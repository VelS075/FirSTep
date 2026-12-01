const peserta = [
    {nama: "Andi", umur: 19, lulus: true},
    {nama: "Budi", umur: 17, lulus: false},
    {nama: "Cana", umur: 22, lulus: true},
    {nama: "Diana", umur: 16, lulus: false},
    {nama: "Eron", umur: 25, lulus: true}
];

const list_peserta_min18 = peserta.filter(peserta => peserta.umur >= 18);
console.log("==daftar peserta berusia minimum 18 tahun==");
for(let i=0;i<list_peserta_min18.length;i++) {
    console.log(list_peserta_min18[i]);
}
console.log("==========\n");

const list_nama_peserta = peserta.map(peserta => peserta.nama);
console.log("==Daftar nama peserta==");
for(let i=0;i<peserta.length;i++) {
    console.log(list_nama_peserta[i], ",");
}
console.log("==========\n");

const dicari = peserta.find(peserta => peserta.nama === "Diana");
if(dicari) {
    console.log(dicari, " ditemukan.\n");
} else {
    console.log("data tidak ditemukan.\n");
}

const jumlah_lulus = peserta.reduce((a, b) => {
    return a + b.lulus;
}, 0);
console.log("Jumlah peserta yang lulus sebanyak ", jumlah_lulus, " orang\n");

const umur_rata_rata_peserta = peserta.reduce((a, b) => {
    return a + b.umur;
}, 0);
console.log("umur rata-rata peserta sekitar ", umur_rata_rata_peserta/peserta.length, " tahun");

const list_peserta_belum_lulus = peserta.filter(peserta => peserta.lulus === false);
console.log("==daftar peserta yang belum lulus==");
for(let i=0;i<list_peserta_belum_lulus.length;i++) {
    console.log(list_peserta_belum_lulus[i]);
}
console.log("==========\n");

const list_status_peserta = peserta.map(peserta => peserta.nama + (" - " + (peserta.lulus ? "lulus" : "Belum lulus")));
console.log("==daftar status peserta==");
for(let i=0;i<list_status_peserta.length;i++) {
    console.log(list_status_peserta[i]);
}
console.log("==========\n");

const jumlah_status = peserta.reduce((a, b) => {
    if(b.lulus) a.lulus += 1;
    else a.belum_lulus += 1;
    return a;
}, {
    lulus: 0,
    belum_lulus: 0
});
console.log(jumlah_status);