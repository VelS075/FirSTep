let a = [{a:1},{a:1},{a:2, el: "api"},{a:3},{a:1},{a:4},{a:2}];
let b = ["air", "daun"];
a = a.concat(b);
a[a.findIndex(a=>a.a===4)] = null;
console.log(a[a.length-1]);