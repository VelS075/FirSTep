let res;
let a = document.getElementById("a");
let b = document.getElementById("b");
let c = document.getElementById("c");
let d = document.getElementById("d");

async function methodManip(val) {
    try {
        switch(val) {
            case "a":
                res = await fetch("index.php", {method: "POST"});
                break;
            case "b":
                res = await fetch("index.php", {method: "GET"});
                break;
            case "c":
                res = await fetch("index.php", {method: "PUT"});
                break;
            case "d":
                res = await fetch("index.php", {method: "PATCH"});
                break;
            default:
                break;
        }
        if(!res.ok) throw new Error("HTTP: " + res.status);
        document.body.innerHTML = await res.text();
    }
    catch(err) {
        let x = document.createElement("p");
        x.textContent = err.message;
        document.body.appendChild(x);
    }
}

a.addEventListener("click", ()=>{
    methodManip("a");
});
b.addEventListener("click", ()=>{
    methodManip("b");
});
c.addEventListener("click", ()=>{
    methodManip("c");
});
d.addEventListener("click", ()=>{
    methodManip("d");
});