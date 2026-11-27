<?php
declare(strict_types=1);
require __DIR__ . '/_base.php';
solo_metodo('GET');

$campos = 'slug, nombre, descripcion, caracteristicas, como_funciona, imagen, galeria, orden';

function normalizar(array $p): array
{
    $p['galeria'] = json_decode((string) ($p['galeria'] ?? '[]'), true) ?: [];
    $p['caracteristicas'] = (string) ($p['caracteristicas'] ?? '');
    $p['como_funciona'] = (string) ($p['como_funciona'] ?? '');
    $p['orden'] = (int) $p['orden'];
    return $p;
}

if (isset($_GET['slug'])) {
    $slug = slug_valido($_GET['slug']) ?? responder_error('Producto inválido.', 404);
    $st = db()->prepare("SELECT $campos FROM productos WHERE slug = :slug AND publicado = 1 LIMIT 1");
    $st->execute([':slug' => $slug]);
    $p = $st->fetch();
    $p ? responder(normalizar($p), 200, 300) : responder_error('Producto no encontrado.', 404);
}

$filas = db()->query("SELECT $campos FROM productos WHERE publicado = 1 ORDER BY orden ASC, nombre ASC")->fetchAll();
responder(array_map('normalizar', $filas), 200, 300);
