let list_nama = [ "Andi", "Budi", "Cana", "Diana", "Eron"];
let list_nama_min18 = [];

class InfoPeserta {
    constructor(nama, umur, status_kelulusan) {
        this.nama = nama;
        this.umur = umur;
        this.status_kelulusan = status_kelulusan;
    }
}

function counting(a) {
    let jumlah = 0;
    for(let i = 0; i<a.length; i++) {
        jumlah+=1;
    }
    return jumlah;
}

console.log("jumlah peserta adalah ", counting(list_nama), " orang");

for(let i = 0; i<list_nama.length; i++) {
    list_nama[i] = new InfoPeserta(list_nama[i], i*8, true);
    console.log(list_nama[i]);
    
    if(list_nama[i].umur >= 18) list_nama_min18[list_nama_min18.length] = list_nama[i].nama;
}

for(let i = 0; i<list_nama_min18.length; i++) {
    console.log(list_nama_min18[i]);
}