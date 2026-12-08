<?php
    $nama = '';
    $email = '';
    $umur = 0;
    $keahlian = [];
    $errors = [];
    $submited = $_SERVER['REQUEST_METHOD']==='POST';

    if($submited) {
        $rawNama = $_POST['nama'] ?? '';
        $rawEmail = $_POST['email'] ?? '';
        $rawKeahlian = $_POST['keahlian'] ?? [];
        $rawUmur = $_POST['umur'] ?? 0;

        $nama = is_string($rawNama) ? trim($rawNama) : '';
        $email = is_string($rawEmail) ? trim($rawEmail) : '';
        $umur = is_numeric($rawUmur) ? trim($rawUmur) : 0;
        $keahlian = is_array($rawKeahlian) ? $rawKeahlian : [];

        if($nama==='') {
            $errors[] = 'Nama wajib diisi!';
        }
        if($umur<17 || $umur>60) {
            $errors[] = 'Umur tidak valid!';
        } elseif (!filter_var($umur, FILTER_VALIDATE_INT))
        if(count($keahlian)<1) {
            $errors[] = 'Wajib memilih setidaknya satu keahlian!';
        } 
        if($email==='') {
            $errors[] = 'Email wajib diisi!';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Format email tidak valid';
        }
    }
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Belajar PHP</title>
</head>
<body>
    <h1>Registrasi Developer</h1>

    <form method="POST">
        <label for="nama">Nama</label>
        <input type="text" name="nama" id="nama">
        <label for="email">Email</label>
        <input type="email" name="email" id="email">
        <label for="umur">Umur</label>
        <input type="number" name="umur" id="umur">
        <fieldset>
            <input type="checkbox" name="keahlian[]" value="js">js
            <input type="checkbox" name="keahlian[]" value="html">html
            <input type="checkbox" name="keahlian[]" value="css">css
            <input type="checkbox" name="keahlian[]" value="php">php
        </fieldset>
        <br><br><button type="submit">Kirim</button>
    </form>
    <?php if($submited): ?>
        <?php if(count($errors)>0): ?>
            <h3>Terdapat kesalahan!</h3>
            <?php foreach ($errors as $v): ?>
                <p><?= htmlspecialchars($v, ENT_QUOTES, 'UTF-8') ?></p>
            <?php endforeach; ?>
            
            <?php $o = ''; $p = 0; ?>
            <?php foreach($keahlian as $v): ?>
                <?php $o .= $v; ?>
                <?php $p += 1; ?>
                <?php if(($p+1)<=count($keahlian)): ?>
                    <?php $o .= ', '; ?>
                <?php endif; ?>
            <?php endforeach; ?>
            <p>Keahlian: <?= htmlspecialchars($o, ENT_QUOTES, 'UTF-8') ?></p>
        <?php else: ?>
            <h3>Data divalidasi!</h3>
            <p>Nama: <?= htmlspecialchars($nama, ENT_QUOTES, 'UTF-8') ?></p>
            <p>Email: <?= htmlspecialchars($email, ENT_QUOTES, 'UTF-8') ?></p>
            <p>Umur: <?= htmlspecialchars($umur, ENT_QUOTES, 'UTF-8') ?></p>
            <?php $o = ''; $p = 0; ?>
            <?php foreach($keahlian as $v): ?>
                <?php $o .= $v; ?>
                <?php $p += 1; ?>
                <?php if(($p+1)<=count($keahlian)): ?>
                    <?php $o .= ', '; ?>
                <?php endif; ?>
            <?php endforeach; ?>
            <p>Keahlian: <?= htmlspecialchars($o, ENT_QUOTES, 'UTF-8') ?></p>
        <?php endif; ?>
    <?php endif; ?>
</body>
</html>