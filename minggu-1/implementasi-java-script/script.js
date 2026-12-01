function getInfo() {
    let nama = document.getElementById("nama").value;
    let umur = document.getElementById("umur").value;
    let status_belajar = document.querySelector('#status input[name="status"]:checked');
    status_belajar = status_belajar ? status_belajar.value : null;
    status_belajar = (status_belajar === "aktif");

    console.log("Nama : ", nama);
    if(umur < 18) {
        console.log("Belum cukup 18 tahun");
    } else {
        console.log("Sudah 18 tahunan");
    }
    console.log("Status belajar ", status_belajar);
}

function tambah() {
    let a1 = document.getElementById("angka1").value;
    let a2 = document.getElementById("angka2").value;
    let jenis = document.getElementById("logo").value;
    let hasil;

    switch(jenis) {
        case "tambah":
            hasil = (a1*1)+(a2*1);
            break;
        
        case "kurang":
            hasil = (a1*1)-(a2*1);
            break;
        
        case "kali":
            hasil = a1*a2;
            break;
        
        case "bagi":
            hasil = a1/a2;
            break;
    }

    console.log("hasil = ", hasil);
}