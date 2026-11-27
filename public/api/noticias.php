<?php
declare(strict_types=1);
require __DIR__ . '/_base.php';
solo_metodo('GET');

if (isset($_GET['slug'])) {
    $slug = slug_valido($_GET['slug']) ?? responder_error('Noticia inválida.', 404);
    $st = db()->prepare('SELECT slug, titulo, cuerpo, fecha FROM noticias WHERE slug = :slug AND publicado = 1 AND fecha <= CURDATE() LIMIT 1');
    $st->execute([':slug' => $slug]);
    $n = $st->fetch();
    $n ? responder($n, 200, 300) : responder_error('Noticia no encontrada.', 404);
}

$limite = filter_var($_GET['limite'] ?? 50, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 100, 'default' => 50]]);
$st = db()->prepare('SELECT slug, titulo, cuerpo, fecha FROM noticias WHERE publicado = 1 AND fecha <= CURDATE() ORDER BY fecha DESC, id DESC LIMIT :limite');
$st->bindValue(':limite', $limite, PDO::PARAM_INT);
$st->execute();
responder($st->fetchAll(), 200, 300);
