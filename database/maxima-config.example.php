<?php
/**
 * Copiá este archivo como  /home/TU_USUARIO_CPANEL/maxima-config.php
 * (FUERA de public_html: así nunca se puede descargar desde la web).
 * Permisos recomendados: 600.
 */
return [
    'db' => [
        'host'   => 'localhost',
        'nombre' => 'usuario_maxima',          // base creada en cPanel → Bases de datos MySQL
    ],
    // Usuario con privilegio SOLO "SELECT"
    'lectura' => [
        'usuario' => 'usuario_lector',
        'clave'   => 'CAMBIAR-clave-larga-1',
    ],
    // Usuario con privilegios "SELECT", "INSERT" y "DELETE" (formulario + límite de envíos)
    'formulario' => [
        'usuario' => 'usuario_form',
        'clave'   => 'CAMBIAR-clave-larga-2',
    ],
    // Cadena aleatoria de 64+ caracteres (firma tokens y anonimiza IPs)
    'secreto' => 'CAMBIAR-por-una-cadena-aleatoria-larga',
    'mail' => [
        'para'  => 'info@maximasrl.com.ar',
        'desde' => 'web@maximasrl.com.ar',     // crear esta casilla en cPanel → Cuentas de correo
    ],
    // Cloudflare Turnstile (opcional, gratis). Dejar '' para no usarlo.
    'turnstile_secret' => '',
    'origen' => 'https://maximasrl.com.ar',
];
