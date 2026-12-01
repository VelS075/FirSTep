const a1 = document.getElementById("t1");
const a2 = document.getElementById("t2");
const a3 = document.getElementById("t3");
const a4 = document.getElementById("t4");
const a5 = document.getElementById("t5");
const a6 = document.getElementById("t6");
const a7 = document.getElementById("t7");
const a8 = document.getElementById("t8");
const a9 = document.getElementById("t9");
const a0 = document.getElementById("t0");

const tambah = document.getElementById("tambah");
const kali = document.getElementById("kali");
const kurang = document.getElementById("kurang");
const bagi = document.getElementById("bagi");

const bersih = document.getElementById("bersih");
const hapus = document.getElementById("hapus");
const reverse = document.getElementById("reverse");
const persen = document.getElementById("persen");
const koma = document.getElementById("koma");
const hasil = document.getElementById("hasil");

const panel = document.getElementById("panel");
let mkonten = "";
let skonten = "";

let data = [{id:0,val:0,mode:"normal"}];
let idx = 0;
let nid = 1;
// ============================================


function display(value) {
    panel.textContent = "";
    switch(value) {
        case "tambah":
            mkonten += String(data[idx-1].val);
            mkonten += " + ";
            panel.textContent = mkonten;
            break;
        case "kurang":
            mkonten += String(data[idx-1].val);
            mkonten += " - ";
            panel.textContent = mkonten;
            break;
        case "kali":
            mkonten += String(data[idx-1].val);
            mkonten += " x ";
            panel.textContent = mkonten;
            break;
        case "bagi":
            mkonten += String(data[idx-1].val);
            mkonten += " / ";
            panel.textContent = mkonten;
            break;
        case "hasil":
            mkonten = data[idx].val;
            panel.textContent = mkonten;
            skonten = "";
            mkonten = "";
            break;
        default:
            skonten = String(data[idx].val);
            panel.textContent = mkonten + skonten;
    }
}
function operasi(value) {
    switch(value) {
        case "tambah":
            data[idx].mode = value;
            data.push({id:nid++,val:null,mode:"normal"});
            idx++;
            break;
        case "kurang":
            data[idx].mode = value;
            data.push({id:nid++,val:null,mode:"normal"});
            idx++;
            break;
        case "kali":
            data[idx].mode = value;
            data.push({id:nid++,val:null,mode:"normal"});
            idx++;
            break;
        case "bagi":
            data[idx].mode = value;
            data.push({id:nid++,val:null,mode:"normal"});
            idx++;
            break;
        case "hasil":
            let metadata = {id:null,val:null,mode:"normal"};
            let prioritas1 = data.filter(data=>data.mode === "kali"||data.mode === "bagi");
            console.log(prioritas1);
            console.log(data);
            for(let j=0;j<prioritas1.length;j++) {
                if(!metadata.val) {
                    console.log("yes");
                    if(prioritas1[j].mode === "kali") metadata.val = prioritas1[j].val * (data.find(data=>data.id===(prioritas1[j].id + 1)).val ? data.find(data=>data.id===(prioritas1[j].id + 1)).val : 1);
                    else metadata.val = metadata.val = prioritas1[j].val / (data.find(data=>data.id===(prioritas1[j].id + 1)).val ? data.find(data=>data.id===(prioritas1[j].id + 1)).val : 1);
                } else {
                    if(metadata.mode === "kali") metadata.val*=(data.find(data=>data.id===(metadata.id + 1)) ? data.find(data=>data.id===(metadata.id + 1)) : 1);
                    else metadata.val/=(data.find(data=>data.id===(metadata.id + 1)) ? data.find(data=>data.id===(metadata.id + 1)) : 1);
                }
                metadata.mode = data.find(data=>data.id===(prioritas1[j].id + 1)).mode;
                metadata.id = prioritas1[j].id + 1
                data[data.findIndex(data=>data.id===prioritas1[j].id)].id = false;
                if(metadata.mode !== "kali"||metadata.mode !== "bagi") {
                    data[data.findIndex(data=>data.id===metadata.id)] = metadata;
                }
            }
            data = data.filter(data=>data.id !==false);
            metadata = {id:1,val:data[0].val,mode:"normal"};
            for(let k=0;k<data.length-1;k++) {
                console.log(data[k].val);
                console.log(data[k+1].val);
                if(data[k].mode === "tambah") metadata.val += data[k+1].val;
                else metadata.val -= data[k+1].val;
            }
            data = [metadata];
            idx = 0;
            nid = 2;

            console.log(metadata);
            console.log(data);
            break;
        default:
            if(!data[idx].val) data[idx].val = 0;
            data[idx].val*=10;
            data[idx].val+=value;
    }
}


// Deklarasi event listener
a1.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(1);
    display("normal");
});

a2.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(2);
    display("normal");
});
a3.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(3);
    display("normal");
});
a4.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(4);
    display("normal");
});
a5.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(5);
    display("normal");
});
a6.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(6);
    display("normal");
});
a7.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(7);
    display("normal");
});
a8.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(8);
    display("normal");
});
a9.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(9);
    display("normal");
});
a0.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi(0);
    display("normal");
});
bersih.addEventListener("click", (e)=>{
    e.preventDefault();

    data[idx].val = 0;
    data[idx].mode = "normal";
    idx = 0;

    panel.textContent = data[idx].val;
});
hapus.addEventListener("click", (e)=>{
    e.preventDefault();

    data[idx].val = String(data[idx].val);

    data[idx].val = Number(data[idx].val) - Number(data[idx].val[data[idx].val.length - 1]);
    data[idx].val /= 10;

    panel.textContent = data[idx].val;
});
tambah.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi("tambah");
    display("tambah");
});
kurang.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi("kurang");
    display("kurang");
});
kali.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi("kali");
    display("kali");
});
bagi.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi("bagi");
    display("bagi");
});
hasil.addEventListener("click", (e)=>{
    e.preventDefault();
    operasi("hasil");
    display("hasil");
})