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
            $nilai_tugas = 80;
            $nilai_uts = 75;
            $nilai_uas = 90;
            $status = false;

            $hasil = $nilai_tugas + $nilai_uts + $nilai_uas;
            $hasil /= 3;

            if($hasil >= 75) $status = true;
            echo "Nama: " . $nama . "<br>" .
                "Nilai tugas: " . $nilai_tugas . "<br>" .
                "Nilai UTS: " . $nilai_uts . "<br>" .
                "Nilai UAS: " . $nilai_uas . "<br>" .
                "Nilai akhir: " . $hasil . "<br>" .
                "Status: " . ($status ? "Lulus" : "Gagal")
        ?>
    </main>
</body>
</html>