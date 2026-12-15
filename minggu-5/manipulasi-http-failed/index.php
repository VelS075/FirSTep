<?php

    require_once 'router/route.php';
    require_once 'karakter_render.php';

    $webInit = new Route();
    $objek;

    $objek = new Karakter($_SERVER['REQUEST_METHOD']);
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Belajar http routing pake js dan via fetch PHP</title>
    <link rel="stylesheet" href="style/style.css">
</head>
<body>

    <h1>Testing</h1>
    <button id="a">A</button>
    <button id="b">B</button>
    <button id="c">C</button>
    <button id="d">D</button>

    <h3 id="plain"><?= htmlspecialchars($objek->getInfo(), ENT_QUOTES, 'UTF-8') ?></h3>
    <script src="script.js"></script>
</body>
</html>