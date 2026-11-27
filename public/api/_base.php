<?php
/**
 * Base común de la API (no se accede directamente: lo bloquea api/.htaccess).
 * Las credenciales viven FUERA de public_html, en ~/maxima-config.php.
 * Compatible con PHP 7.2 o superior (recomendado 8.1+).
 */
declare(strict_types=1);

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === '_base.php') {
    http_response_code(404);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Robots-Tag: noindex');
// Sin cabeceras CORS: solo el propio sitio puede leer las respuestas desde el navegador.

ini_set('display_errors', '0');
error_reporting(E_ALL);

function config(): array
{
    static $cfg = null;
    if ($cfg !== null) {
        return $cfg;
    }
    $candidatos = array_filter([
        getenv('MAXIMA_CONFIG') ?: null,
        dirname(__DIR__, 2) . '/maxima-config.php', // /home/usuario/maxima-config.php
        dirname(__DIR__, 3) . '/maxima-config.php',
    ]);
    foreach ($candidatos as $ruta) {
        if (is_file($ruta)) {
            $cfg = require $ruta;
            return $cfg;
        }
    }
    error_log('[maxima] No se encontró maxima-config.php');
    responder_error('Servicio no disponible.', 503);
}

/** Conexión PDO. $perfil: 'lectura' (solo SELECT) o 'formulario'. */
function db(string $perfil = 'lectura'): PDO
{
    static $conexiones = [];
    if (isset($conexiones[$perfil])) {
        return $conexiones[$perfil];
    }
    $c = config();
    $cred = $c[$perfil] ?? null;
    if (!$cred) {
        responder_error('Servicio no disponible.', 503);
    }
    try {
        $dsn = sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $c['db']['host'], $c['db']['nombre']);
        $pdo = new PDO($dsn, $cred['usuario'], $cred['clave'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false, // consultas preparadas reales
        ]);
    } catch (Throwable $e) {
        error_log('[maxima] DB: ' . $e->getMessage());
        responder_error('Servicio no disponible.', 503);
    }
    return $conexiones[$perfil] = $pdo;
}

function responder($data, int $codigo = 200, int $cacheSegundos = 0): void
{
    http_response_code($codigo);
    header($cacheSegundos > 0 ? "Cache-Control: public, max-age=$cacheSegundos" : 'Cache-Control: no-store');
    echo json_encode(['ok' => true, 'data' => $data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function responder_error(string $mensaje, int $codigo = 400): void
{
    http_response_code($codigo);
    header('Cache-Control: no-store');
    echo json_encode(['ok' => false, 'error' => $mensaje], JSON_UNESCAPED_UNICODE);
    exit;
}

function solo_metodo(string $metodo): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== $metodo) {
        header("Allow: $metodo");
        responder_error('Método no permitido.', 405);
    }
}

function slug_valido(?string $s): ?string
{
    return ($s !== null && preg_match('/^[a-z0-9-]{1,120}$/', $s)) ? $s : null;
}

function ip_hash(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return hash_hmac('sha256', $ip, config()['secreto']);
}
