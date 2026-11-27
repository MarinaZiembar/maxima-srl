<?php
/**
 * Formulario de contacto con 6 capas antispam:
 *  1) Mismo origen   2) Campo trampa (honeypot)   3) Token firmado + tiempo mínimo de llenado
 *  4) Límite de envíos por IP   5) Filtro de contenido (links)   6) Cloudflare Turnstile (opcional)
 */
declare(strict_types=1);
require __DIR__ . '/_base.php';
solo_metodo('POST');

$cfg = config();

// 1) Origen
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = parse_url($cfg['origen'], PHP_URL_HOST);
if ($origen !== '' && parse_url($origen, PHP_URL_HOST) !== $host && parse_url($origen, PHP_URL_HOST) !== 'www.' . $host) {
    responder_error('Origen no permitido.', 403);
}

$crudo = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($crudo ?: '', true);
if (!is_array($in)) {
    responder_error('Solicitud inválida.');
}
$txt = function (string $k, int $max) use ($in): string {
    return mb_substr(trim((string) ($in[$k] ?? '')), 0, $max);
};

// 2) Honeypot: a los bots les decimos que salió bien, pero no hacemos nada
if ($txt('sitio_web', 200) !== '') {
    responder(['enviado' => true]);
}

// 3) Token y tiempo mínimo (3 s) / máximo (2 h)
[$ts, $firma] = array_pad(explode('.', (string) ($in['token'] ?? ''), 2), 2, '');
$edad = time() - (int) $ts;
if (!ctype_digit($ts) || !hash_equals(hash_hmac('sha256', $ts, $cfg['secreto']), $firma) || $edad > 7200) {
    responder_error('El formulario venció. Recargá la página e intentá de nuevo.', 400);
}
if ($edad < 3) {
    responder_error('Esperá unos segundos y volvé a enviar.', 400);
}

// Validación
$nombre = $txt('nombre', 100);
$empresa = $txt('empresa', 120);
$email = $txt('email', 150);
$telefono = $txt('telefono', 40);
$mensaje = $txt('mensaje', 3000);
if (mb_strlen($nombre) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($mensaje) < 10) {
    responder_error('Revisá nombre, email y mensaje.', 422);
}
if ($telefono !== '' && !preg_match('/^[0-9 +()\-.]{6,40}$/', $telefono)) {
    responder_error('El teléfono no es válido.', 422);
}

// 5) Contenido típico de spam
if (preg_match_all('~https?://|www\.~i', $mensaje) > 2 || preg_match('~<a\s|\[url|\[link~i', $mensaje)) {
    responder_error('El mensaje no puede contener enlaces.', 422);
}

// 6) Turnstile (si está configurado)
if (!empty($cfg['turnstile_secret'])) {
    $respuesta = (string) ($in['cf-turnstile-response'] ?? '');
    $ctx = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => 'Content-Type: application/x-www-form-urlencoded',
        'content' => http_build_query(['secret' => $cfg['turnstile_secret'], 'response' => $respuesta, 'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '']),
        'timeout' => 8,
    ]]);
    $r = json_decode((string) @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx), true);
    if (empty($r['success'])) {
        responder_error('No pudimos verificar que seas una persona. Intentá de nuevo.', 400);
    }
}

// 4) Límite: 5 envíos por hora por IP
$pdo = db('formulario');
$ip = ip_hash();
$pdo->exec('DELETE FROM limite_envios WHERE creado_en < (NOW() - INTERVAL 1 DAY)');
$st = $pdo->prepare('SELECT COUNT(*) FROM limite_envios WHERE ip_hash = :ip AND creado_en > (NOW() - INTERVAL 1 HOUR)');
$st->execute([':ip' => $ip]);
if ((int) $st->fetchColumn() >= 5) {
    responder_error('Recibimos varios mensajes desde tu conexión. Probá de nuevo más tarde.', 429);
}
$pdo->prepare('INSERT INTO limite_envios (ip_hash) VALUES (:ip)')->execute([':ip' => $ip]);

// Guardar respaldo
$pdo->prepare('INSERT INTO mensajes (nombre, empresa, email, telefono, mensaje, ip_hash) VALUES (:n, :e, :m, :t, :x, :ip)')
    ->execute([':n' => $nombre, ':e' => $empresa ?: null, ':m' => $email, ':t' => $telefono ?: null, ':x' => $mensaje, ':ip' => $ip]);

// Enviar mail (sin saltos de línea en cabeceras para evitar inyección)
$limpio = function (string $s): string {
    return str_replace(["\r", "\n", '%0a', '%0d'], ' ', $s);
};
$asunto = mb_encode_mimeheader('Consulta web: ' . $limpio($nombre), 'UTF-8');
$cuerpo = "Nombre: $nombre\nEmpresa: " . ($empresa ?: '-') . "\nEmail: $email\nTeléfono: " . ($telefono ?: '-') . "\n\nMensaje:\n$mensaje\n\n--\nEnviado desde el formulario de maximasrl.com.ar";
$cabeceras = implode("\r\n", [
    'From: Sitio web Máxima <' . $cfg['mail']['desde'] . '>',
    'Reply-To: ' . $limpio($email),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);
if (!@mail($cfg['mail']['para'], $asunto, $cuerpo, $cabeceras, '-f' . $cfg['mail']['desde'])) {
    error_log('[maxima] Falló mail(); el mensaje quedó guardado en la tabla mensajes.');
}

responder(['enviado' => true]);
