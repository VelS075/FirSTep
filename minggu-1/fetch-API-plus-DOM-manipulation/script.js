let loaded = false;

async function loadingData() {        
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!res.ok) {
            throw new Error("HTTP: " + res.status);
        }

        const data = await res.json();

        const daftarPengguna = data.map(user => ({
            nama: user.name,
            email: user.email
        }));

        for(let i=0;i<daftarPengguna.length;i++) {
            let e = document.createElement("tr");
            let eNama = document.createElement("td");
            let eEmail = document.createElement("td");
            e.style.display = "grid";
            e.style.gridTemplateColumns = "1fr 1fr";
            e.style.border = "solid black 1px";
            eNama.textContent = daftarPengguna[i].nama;
            eNama.style.padding = "0px 10px";
            eNama.style.borderRight = "solid black 1px";
            eEmail.textContent = daftarPengguna[i].email;
            eEmail.style.padding = "0px 10px";

            let p = document.getElementById("tabel");

            p.appendChild(e);
            
            e.appendChild(eNama);
            e.appendChild(eEmail);
        }
        document.getElementById("pesan").textContent = "";
        document.getElementById("load").style.display = "block";

    } catch(error) {
        document.getElementById("pesan").textContent = "Error: " + error.message;
        document.getElementById("load").textContent = "Muat ulang data";
        document.getElementById("load").style.display = "block";
    }
}

document.getElementById("load").addEventListener("click", (e)=>{
    e.preventDefault();

    document.getElementById("pesan").textContent = "Memuat...";
    document.getElementById("load").style.display = "none";

    if(loaded) {
        document.getElementById("tabel").replaceChildren();
    } else {
        loaded = true;
        document.getElementById("load").textContent = "Muat ulang data";
    }

    loadingData();

})