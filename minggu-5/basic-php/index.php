<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>latihan php</title>
</head>
<body>
    <main>
        <?php
            $nama = "Velithra";
            $jurusan = "Teknik informatika";
            $target = "Junior fullstack developer";
            $bahasa = "PHP";
            $sedang_belajar = true;

            echo "Nama: " . $nama . "<br>" .
                "Jurusan: " . $jurusan . "<br>" .
                "Bahasa: " . $bahasa . "<br>" .
                "Target: " . $target . "<br>" .
                "Sedang belajar?: " . ($sedang_belajar ? "true" : "false");
        ?>
    </main>
</body>
</html>