let letterSearch = ["olma ", "anor", "behi", "nokis", "tarvuz", "shaftoli", "o'rik", "gilos", "anjir", "qovun"];
let n = [];
let a = [];
letterSearch.forEach((item) => {
    if(item.includes("n")) {
        n.push(item);
    } else {
        a.push(item);
    }
}); 
console.log(n, "n harifi QATNASHGAN so'zlar");
console.log(a, "n harifi QATNASHMAGAN so'zlar");

