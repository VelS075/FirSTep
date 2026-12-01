let dataPelajar = [];

let selectItem = null;
let nid = 1;

let localData = JSON.parse(localStorage.getItem("data"));

function update() {

    jumlahStatus.lulus = dataPelajar.filter(dataPelajar=>dataPelajar.statusKelulusan === "lulus").length;
    jumlahStatus.belum_lulus = dataPelajar.filter(dataPelajar=>dataPelajar.statusKelulusan === "tidak").length;

    document.getElementById("jumlah_lulus").textContent = jumlahStatus.lulus;
    document.getElementById("jumlah_tak_lulus").textContent = jumlahStatus.belum_lulus;

    localStorage.setItem("data", JSON.stringify(dataPelajar));
}

if(localData) {
    dataPelajar = localData;
    nid = dataPelajar.reduce((a, b)=> Math.max(a, b.id), 0) + 1;
    jumlahStatus = {
        lulus: dataPelajar.filter(dataPelajar=>dataPelajar.statusKelulusan === "lulus").length,
        belum_lulus: dataPelajar.filter(dataPelajar=>dataPelajar.statusKelulusan === "tidak").length
    }

    for(let i=0;i<dataPelajar.length;i++) {
        const item = dataPelajar[i];

        let tabel = document.getElementById("tabel");
        let cel = document.createElement("tr");
        cel.id = item.id;
        cel.style.display = "grid";
        cel.style.gridTemplateColumns = "1fr 1fr 1fr";
        cel.style.borderRight = "solid black 1px";
        cel.style.borderLeft = "solid black 1px";
        cel.style.borderBottom = "solid black 1px";
        cel.addEventListener("click", ()=>{
            if(selectItem != item.id) {
                selectItem ? (document.getElementById(String(selectItem)).style.backgroundColor = "white") : 0;
                selectItem ? (document.getElementById(String(selectItem)).style.color = "black") : 0;
                selectItem = item.id;
                cel.style.backgroundColor = "black";
                cel.style.color = "white";
                document.getElementById("hapus").style.display = "block";
            }
            else {
                selectItem = null;
                cel.style.backgroundColor = "white";
                cel.style.color = "black";
                document.getElementById("hapus").style.display = "none";
            }
        });
        tabel.appendChild(cel);

        let incel1 = document.createElement("td");
        incel1.textContent = item.nama;
        incel1.style.textAlign = "center";
        cel.appendChild(incel1);
        let incel2 = document.createElement("td");
        incel2.textContent = String(item.umur);
        incel2.style.borderRight = "solid black 1px";
        incel2.style.borderLeft = "solid black 1px";
        incel2.style.textAlign = "center";
        cel.appendChild(incel2);
        let incel3 = document.createElement("td");
        incel3.textContent = item.statusKelulusan;
        incel3.style.textAlign = "center";
        cel.appendChild(incel3);

    }
    update();
}

document.getElementById("inp").addEventListener("submit", (e)=>{
    e.preventDefault();
    let nama = document.getElementById("nama");
    let umur = document.getElementById("umur");
    let statusKelulusan = document.querySelector('#status input[name="status"]:checked');
    statusKelulusan = statusKelulusan ? statusKelulusan.value : null;
    statusKelulusan = (statusKelulusan === "lulus");

    let data = {
        id: nid++,
        nama: nama.value,
        umur: Number(umur.value),
        statusKelulusan: (statusKelulusan ? "lulus" : "tidak")
    }

    dataPelajar.push(data);

    let tabel = document.getElementById("tabel");
    let cel = document.createElement("tr");
    cel.id = data.id;
    cel.style.display = "grid";
    cel.style.gridTemplateColumns = "1fr 1fr 1fr";
    cel.style.borderRight = "solid black 1px";
    cel.style.borderLeft = "solid black 1px";
    cel.style.borderBottom = "solid black 1px";
    cel.addEventListener("click", ()=>{
        if(selectItem != data.id) {
            selectItem ? (document.getElementById(String(selectItem)).style.backgroundColor = "white") : 0;
            selectItem ? (document.getElementById(String(selectItem)).style.color = "black") : 0;
            selectItem = data.id;
            cel.style.backgroundColor = "black";
            cel.style.color = "white";
            document.getElementById("hapus").style.display = "block";
        }
        else {
            selectItem = null;
            cel.style.backgroundColor = "white";
            cel.style.color = "black";
            document.getElementById("hapus").style.display = "none";
        }
        console.log(selectItem);
    });
    tabel.appendChild(cel);

    let incel1 = document.createElement("td");
    incel1.textContent = dataPelajar[dataPelajar.length-1].nama;
    incel1.style.textAlign = "center";
    cel.appendChild(incel1);
    let incel2 = document.createElement("td");
    incel2.textContent = "" + dataPelajar[dataPelajar.length-1].umur;
    incel2.style.borderRight = "solid black 1px";
    incel2.style.borderLeft = "solid black 1px";
    incel2.style.textAlign = "center";
    cel.appendChild(incel2);
    let incel3 = document.createElement("td");
    incel3.textContent = "" + dataPelajar[dataPelajar.length-1].statusKelulusan;
    incel3.style.textAlign = "center";
    cel.appendChild(incel3);

    update();

    e.currentTarget.reset();

});

document.getElementById("hapus").addEventListener("click", (e)=>{
    e.preventDefault();

    if(selectItem === null) return;
    document.getElementById(selectItem).remove();
    dataPelajar = dataPelajar.filter(dataPelajar=>dataPelajar.id !== selectItem);
    selectItem = null;
    document.getElementById("hapus").style.display = "none";

    update();
})