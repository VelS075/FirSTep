async function ambilPengguna() {
    
    try {

        const respon = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!respon.ok) {
            throw new Error("HTTP Error: " + respon.status);
        }

        const data = await respon.json();

        let namaPengguna = data.map(data=>data.name);
        let emailPengguna = data.map(data=>data.email);

        console.log(namaPengguna, "\n", emailPengguna);

    } catch(error) {
        console.log(error.message);
    }

}

ambilPengguna();