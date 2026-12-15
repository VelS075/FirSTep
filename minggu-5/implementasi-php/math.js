let efisiensi = [100, 100];
let durasi = 12;
let kuota_dipenuhi = (efisiensi[0]/efisiensi[1]) * durasi;

console.log("Kuota dipenuhi = ", kuota_dipenuhi);

// Perubahan efisiensi:
efisiensi[0] = 75;
kuota_dipenuhi = (efisiensi[0]/efisiensi[1]) * durasi;
console.log("\n\nKuota dipenuhi sekarang = ", kuota_dipenuhi);

// mencari jumlah iterasi agar nilai kuota kembali seperti awal:
let durasi_tambahan = 0;
while(kuota_dipenuhi < durasi*(100/100)) {
    kuota_dipenuhi += (efisiensi[0]/efisiensi[1]);
    durasi_tambahan += 1;
}
console.log("\n\nDurasi tambahan yang diperlukan = ", durasi_tambahan, " hari\nKuota dipenuhi sekarang = ", kuota_dipenuhi);