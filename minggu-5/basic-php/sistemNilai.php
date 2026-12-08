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
            $nilai_tugas = 150;
            $nilai_uts = 80;
            $nilai_uas = 90;

            $hasil = $nilai_tugas + $nilai_uts + $nilai_uas;
            $hasil /= 3;

            // nih validasi rentang nilai
            $hasil = ($hasil>100) ? 100 : (($hasil<0) ? 0 : $hasil);

            $status = ($hasil >= 75);

            $grade = null;
            if($hasil>=85) {
                $grade = "A";
            } elseif ($hasil>=70) {
                $grade = "B";
            } elseif ($hasil>=50) {
                $grade = "C";
            } elseif ($hasil>0) {
                $grade = "D";
            } else {
                $grade = "E";
            }

            $predikat = match ($grade) {
                "A" => "Sangat baik",
                "B" => "Baik",
                "C" => "Cukup",
                "D" => "Kurang",
                "E" => "Sangat kurang"
            };

            echo "Nama: " . $nama . "<br>" .
                "Tugas: " . $nilai_tugas . "<br>" .
                "UTS: " . $nilai_uts . "<br>" .
                "UAS: " . $nilai_uas . "<br>" .
                "Rata-rata: " . $hasil . "<br>" .
                "Grade: " . $grade . "<br>" .
                "Predikat: " . $predikat . "<br>" .
                "Status: " . ($status ? "Lulus" : "Gagal")
        ?>
    </main>
</body>
</html>