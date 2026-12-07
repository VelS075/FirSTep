// ======= Variabel init ===========
const P1a = document.getElementById("1a");const P1b = document.getElementById("1b");const P1c = document.getElementById("1c");const P1d = document.getElementById("1d");const P1e = document.getElementById("1e");const P1f = document.getElementById("1f");const P1g = document.getElementById("1g");const P1h = document.getElementById("1h");
const P2a = document.getElementById("2a");const P2b = document.getElementById("2b");const P2c = document.getElementById("2c");const P2d = document.getElementById("2d");const P2e = document.getElementById("2e");const P2f = document.getElementById("2f");const P2g = document.getElementById("2g");const P2h = document.getElementById("2h");
const P3a = document.getElementById("3a");const P3b = document.getElementById("3b");const P3c = document.getElementById("3c");const P3d = document.getElementById("3d");const P3e = document.getElementById("3e");const P3f = document.getElementById("3f");const P3g = document.getElementById("3g");const P3h = document.getElementById("3h");
const P4a = document.getElementById("4a");const P4b = document.getElementById("4b");const P4c = document.getElementById("4c");const P4d = document.getElementById("4d");const P4e = document.getElementById("4e");const P4f = document.getElementById("4f");const P4g = document.getElementById("4g");const P4h = document.getElementById("4h");
const P5a = document.getElementById("5a");const P5b = document.getElementById("5b");const P5c = document.getElementById("5c");const P5d = document.getElementById("5d");const P5e = document.getElementById("5e");const P5f = document.getElementById("5f");const P5g = document.getElementById("5g");const P5h = document.getElementById("5h");
const P6a = document.getElementById("6a");const P6b = document.getElementById("6b");const P6c = document.getElementById("6c");const P6d = document.getElementById("6d");const P6e = document.getElementById("6e");const P6f = document.getElementById("6f");const P6g = document.getElementById("6g");const P6h = document.getElementById("6h");
const P7a = document.getElementById("7a");const P7b = document.getElementById("7b");const P7c = document.getElementById("7c");const P7d = document.getElementById("7d");const P7e = document.getElementById("7e");const P7f = document.getElementById("7f");const P7g = document.getElementById("7g");const P7h = document.getElementById("7h");
const P8a = document.getElementById("8a");const P8b = document.getElementById("8b");const P8c = document.getElementById("8c");const P8d = document.getElementById("8d");const P8e = document.getElementById("8e");const P8f = document.getElementById("8f");const P8g = document.getElementById("8g");const P8h = document.getElementById("8h");
// .
let pos = [
    {coor:11,isi:[]},{coor:12,isi:[]},{coor:13,isi:[]},{coor:14,isi:[]},{coor:15,isi:[]},{coor:16,isi:[]},{coor:17,isi:[]},{coor:18,isi:[]},
    {coor:21,isi:[]},{coor:22,isi:[]},{coor:23,isi:[]},{coor:24,isi:[]},{coor:25,isi:[]},{coor:26,isi:[]},{coor:27,isi:[]},{coor:28,isi:[]},
    {coor:31,isi:[]},{coor:32,isi:[]},{coor:33,isi:[]},{coor:34,isi:[]},{coor:35,isi:[]},{coor:36,isi:[]},{coor:37,isi:[]},{coor:38,isi:[]},
    {coor:41,isi:[]},{coor:42,isi:[]},{coor:43,isi:[]},{coor:44,isi:[]},{coor:45,isi:[]},{coor:46,isi:[]},{coor:47,isi:[]},{coor:48,isi:[]},
    {coor:51,isi:[]},{coor:52,isi:[]},{coor:53,isi:[]},{coor:54,isi:[]},{coor:55,isi:[]},{coor:56,isi:[]},{coor:57,isi:[]},{coor:58,isi:[]},
    {coor:61,isi:[]},{coor:62,isi:[]},{coor:63,isi:[]},{coor:64,isi:[]},{coor:65,isi:[]},{coor:66,isi:[]},{coor:67,isi:[]},{coor:68,isi:[]},
    {coor:71,isi:[]},{coor:72,isi:[]},{coor:73,isi:[]},{coor:74,isi:[]},{coor:75,isi:[]},{coor:76,isi:[]},{coor:77,isi:[]},{coor:78,isi:[]},
    {coor:81,isi:[]},{coor:82,isi:[]},{coor:83,isi:[]},{coor:84,isi:[]},{coor:85,isi:[]},{coor:86,isi:[]},{coor:87,isi:[]},{coor:88,isi:[]}
];
let killedPion = [{id:"hitam",count:0},{id:"putih",count:0}];
class Entity {
    constructor(a, b, c){
        this.id = a ? a : 0;
        this.kingdom = b ? b : "netral";
        this.type = c ? c : "embrio";
    }
}
let onSelect = {pid:null,cid:null};
// ==================================
// .
// ========= System Method init ===========
const system = {
    starting: ()=>{
        system.load.mainScene();
        system.load.initEntity();
    },
    game: {
        selecting: (value)=>{
            const Vvlue = value;
            let Vid = pos.find(pos=>pos.coor===Vvlue).isi;
            if(Vid.length>0) Vid = Vid[0].id;
            else Vid = "none";
            if(onSelect.pid) {
                if(onSelect.pid===Vvlue) {
                    onSelect = {pid:null,cid:null};
                    console.log("sekarang os: ", onSelect);
                    console.log(Vvlue);
                } else {
                    console.log("y");
                    let Vkingdom = pos.find(pos=>pos.coor===Vvlue).isi;
                    if(Vkingdom.length>0) Vkingdom = Vkingdom[0].kingdom;
                    else Vkingdom = "netral";
                    console.log("y");

                    let sVkingdom = pos.find(pos=>pos.coor===onSelect.pid).isi;
                    if(sVkingdom.length>0) sVkingdom = sVkingdom[0].kingdom;
                    else sVkingdom = "netral";
                    console.log("s: ", sVkingdom);
                    console.log("n: ", Vkingdom);
                    if(onSelect.cid==="none" || (sVkingdom===Vkingdom)) {
                        onSelect.pid = Vvlue;
                        onSelect.cid = Vid;
                        console.log("sekarang os: ", onSelect);
                        console.log(value);
                        console.log(pos);
                        return;
                    }
                    console.log(onSelect.pid);
                    console.log("yg ini kan? ", Vvlue);
                    const Vpath = pos.find(pos=>pos.coor===onSelect.pid).isi[0];
                    system.moving(Vpath, Vvlue);
                }
            } else {
                console.log("value ",Vvlue);
                console.log(onSelect);
                onSelect.pid = Vvlue;
                onSelect.cid = Vid;
                console.log("sekarang os: ", onSelect);
            }
        }
    },
    born: (id, kingdom, type, posisi)=>{
        let Ventity = document.createElement("div");
        Ventity.style.display = "flex";
        Ventity.style.flexDirection = "column";
        Ventity.style.justifyContent = "right";
        Ventity.style.alignItems = "center";
        Ventity.style.height = "100%"

        let Vwear = document.createElement("div");
        Vwear.style.position = "relative";
        Vwear.style.height = "25%";
        Vwear.style.width = "25%";
        Vwear.style.marginTop = "5%";

        let Vhead = document.createElement("div");
        Vhead.style.position = "absolute";
        Vhead.style.zIndex = "2";
        Vhead.style.transform = "translateY(40%)";
        Vhead.style.height = "100%";
        Vhead.style.width = "100%";
        Vhead.style.borderRadius = "50%";

        let Vneck = document.createElement("div");
        Vneck.style.position = "absolute";
        Vneck.style.zIndex = "0";
        Vneck.style.height = "100%";
        Vneck.style.width = "50%";
        Vneck.style.transform = "translateY(120%) translateX(42.5%)";

        let Vbody = document.createElement("div");
        Vbody.style.position = "absolute";
        Vbody.style.zIndex = "1";
        Vbody.style.height = "100%";
        Vbody.style.width = "100%";
        Vbody.style.borderRadius = "20%";
        Vbody.style.transform = "translateY(200%) translateX(0%)";

        let Vleg = document.createElement("div");
        Vleg.style.position = "absolute";
        Vleg.style.zIndex = "2";
        Vleg.style.height = "40%";
        Vleg.style.width = "150%";
        Vleg.style.borderRadius = "20%";
        Vleg.style.transform = "translateY(620%) translateX(-15.5%)";

        let Vfeet = document.createElement("div");
        Vfeet.style.position = "absolute";
        Vfeet.style.zIndex = "1";
        Vfeet.style.height = "50%";
        Vfeet.style.width = "200%";
        Vfeet.style.borderRadius = "50%";
        Vfeet.style.transform = "translateY(560%) translateX(-25%)";

        Vhead.style.border = "solid black 1px";
        Vneck.style.border = "solid black 1px";
        Vbody.style.border = "solid black 1px";
        Vleg.style.border = "solid black 1px";
        Vfeet.style.border = "solid black 1px";

        if(kingdom==="white") {
            Vhead.style.background = "linear-gradient(rgb(247, 255, 202), rgb(255, 255, 255), rgb(221, 221, 221), rgb(221, 221, 221))";
            Vneck.style.background = "linear-gradient(rgb(40, 40, 40), rgb(221, 221, 221), rgb(221, 221, 221))";
            Vbody.style.background = "linear-gradient(rgb(255, 255, 255), rgb(221, 221, 221), rgb(221, 221, 221), rgb(221, 221, 221), rgb(221, 221, 221))";
            Vleg.style.background = "linear-gradient(rgb(255, 255, 255), rgb(221, 221, 221), rgb(221, 221, 221), rgb(221, 221, 221), rgb(221, 221, 221))";
            Vfeet.style.background = "linear-gradient(rgb(255, 255, 255), rgb(255, 255, 255), rgb(255, 255, 255), rgb(221, 221, 221), rgb(221, 221, 221))";
        } else if(kingdom==="black") {
            Vhead.style.background = "linear-gradient(rgb(63, 51, 46), rgb(56, 56, 56), rgb(0, 0, 0), rgb(0, 0, 0))";
            Vneck.style.background = "linear-gradient(rgb(62, 62, 62), rgb(0, 0, 0), rgb(0, 0, 0))";
            Vbody.style.background = "linear-gradient(rgb(81, 69, 63), rgb(0, 0, 0), rgb(0, 0, 0), rgb(0, 0, 0), rgb(0, 0, 0)";
            Vleg.style.background = "linear-gradient(rgb(81, 69, 63), rgb(0, 0, 0), rgb(0, 0, 0), rgb(0, 0, 0), rgb(0, 0, 0)";
            Vfeet.style.background = "linear-gradient(rgb(81, 69, 63), rgb(56, 56, 56), rgb(56, 56, 56), rgb(0, 0, 0), rgb(0, 0, 0)";
        }

        Vwear.appendChild(Vhead);
        Vwear.appendChild(Vneck);
        Vwear.appendChild(Vbody);
        Vwear.appendChild(Vleg);
        Vwear.appendChild(Vfeet);

        Ventity.appendChild(Vwear);
        Ventity.id = String(id);

        document.getElementById(system.reverseParsing(posisi)).appendChild(Ventity);

        let VDentity = new Entity(id, kingdom, type);
        pos.find(pos=>pos.coor===posisi).isi.push(VDentity);
    },
    kill: (path)=>{
        let Vpath = pos.find(pos=>pos.coor===path);
        let Vpion = Vpath.isi.find(isi=>Vpath.isi.id);
        if(Vpion.kingdom === "black") {
            killedPion[0].count += 1;
        } else {
            killedPion[1].count += 1;
        }
        Vpath.isi.pop();
        document.getElementById(Vpion.id).remove();
    },
    parsing: (id)=>{
        id = String(id);
        let Vdata = id[id.length-1];
        id = id.slice(0,-1);
        switch(Vdata) {
            case "a":
                Vdata = "1";
                break;
            case "b":
                Vdata = "2";
                break;
            case "c":
                Vdata = "3";
                break;
            case "d":
                Vdata = "4";
                break;
            case "e":
                Vdata = "5";
                break;
            case "f":
                Vdata = "6";
                break;
            case "g":
                Vdata = "7";
                break;
            case "h":
                Vdata = "8";
                break;
        }
        id+=Vdata;
        return Number(id);
    },
    reverseParsing: (id)=>{
        id = String(id);
        let Vdata = id[id.length-1];
        id = id.slice(0,-1);
        switch(Vdata) {
            case "1":
                Vdata = "a";
                break;
            case "2":
                Vdata = "b";
                break;
            case "3":
                Vdata = "c";
                break;
            case "4":
                Vdata = "d";
                break;
            case "5":
                Vdata = "e";
                break;
            case "6":
                Vdata = "f";
                break;
            case "7":
                Vdata = "g";
                break;
            case "8":
                Vdata = "h";
                break;
        }
        id+=Vdata;
        return String(id);
    },
    load: {
        mainScene: ()=>{
            P1a.addEventListener("click", (e)=>{
                e.preventDefault();
                system.game.selecting(system.parsing(P1a.id));
            });
            P2a.addEventListener("click", (e)=>{
                e.preventDefault();
                system.game.selecting(system.parsing(P2a.id));
            });
            P3a.addEventListener("click", (e)=>{
                e.preventDefault();
                system.game.selecting(system.parsing(P3a.id));
            });
            P4a.addEventListener("click", (e)=>{
                e.preventDefault();
                system.game.selecting(system.parsing(P4a.id));
            });
        },
        initEntity: ()=>{
            let Vdef = true;
            let Vkingdom = "white";
            let Vid = 1;
            let Vposisi = 11;
            let Vtype;
            for(let it=0;it<8;it++) {
                if(Vdef && it>2) {
                    Vkingdom = "black";
                    Vdef = false;
                }
                if(it >= 2 && it < 6) {
                    Vposisi = 71;
                    continue;
                }
                for(let it2=0;it2<8;it2++) {
                    switch(Vposisi) {
                        case 11:
                            Vtype = "benteng";
                            break;
                        case 12:
                            Vtype = "kuda";
                            break;
                        case 13:
                            Vtype = "gajah";
                            break;
                        case 14:
                            Vtype = "raja";
                            break;
                        case 15:
                            Vtype = "menteri";
                            break;
                        case 16:
                            Vtype = "gajah";
                            break;
                        case 17:
                            Vtype = "kuda";
                            break;
                        case 18:
                            Vtype = "benteng";
                            break;
                        default:
                            Vtype = "warrior";
                    }
                    system.born(Vid, Vkingdom, Vtype, Vposisi);
                    Vid++;
                    Vposisi++;
                }
                Vposisi -= Number(String(Vposisi)[String(Vposisi).length-1]);
                Vposisi += 1;
                Vposisi += 10;
            }
            // console.log(pos);
        }
    },
    moving: (pion, path)=>{
        // if(pos.find(pos=>pos.coor===path).isi.length > 0) {
        //     system.kill(path);
        // }

        console.log(
            "ini nilainya woe! ", pion,
            "\nini id nya kocakk! ", pion.id
        );
        
        console.log("path diklik: ", system.reverseParsing(path));
        console.log("ini nilai tujuan: ", pos.find(pos=>pos.coor===path));
        pos.find(pos=>pos.isi[0].id===pion.id).isi.pop();
        pos.find(pos=>pos.coor===path).isi.push(pion);
        let Vpion = document.getElementById(pion.id);
        Vpion.remove();
        onSelect = {pid:null,cid:null};
        console.log(onSelect.pid);
        console.log(onSelect.cid);
        document.getElementById(system.reverseParsing(path)).appendChild(Vpion);
        console.table(pos);
    },
    detect: {
        move: (pion, path)=>{
            if(pion && path) {
                system.moving(pion, path);
            }
        }
    }
}
// =====================================
// .
// ======== Init scene =========
console.table(pos);
system.starting();