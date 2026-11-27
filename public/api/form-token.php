<?php
/** Entrega un token firmado con la hora en que se abrió el formulario. */
declare(strict_types=1);
require __DIR__ . '/_base.php';
solo_metodo('GET');

$ts = (string) time();
$firma = hash_hmac('sha256', $ts, config()['secreto']);
header('Cache-Control: no-store');
echo json_encode(['token' => $ts . '.' . $firma]);
