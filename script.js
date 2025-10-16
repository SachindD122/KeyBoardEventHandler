
let ele = document.querySelector("#srceen");
let keyMap = {
 q: document.querySelector("#q"),
 w: document.querySelector("#w"),
 e: document.querySelector("#e"),
 r: document.querySelector("#r"),
 t: document.querySelector("#t"),
 y: document.querySelector("#y"),
 u: document.querySelector("#u"),
 i: document.querySelector("#i"),
 o: document.querySelector("#o"),
 p: document.querySelector("#p"),
 a: document.querySelector("#a"),
 s: document.querySelector("#s"),
 d: document.querySelector("#d"),
 f: document.querySelector("#f"),
 g: document.querySelector("#g"),
 h: document.querySelector("#h"),
 j: document.querySelector("#j"),
 k: document.querySelector("#k"),
 l: document.querySelector("#l"),
 z: document.querySelector("#z"),
 x: document.querySelector("#x"),
 c: document.querySelector("#c"),
 v: document.querySelector("#v"),
 b: document.querySelector("#b"),
 n: document.querySelector("#n"),
 m: document.querySelector("#m")
};

function resetAll() {
 for (let k in keyMap) {
  keyMap[k].style.backgroundColor = "#ddd";
 }
}

document.addEventListener("keydown", (event) => {
 let key = event.key.toLowerCase();
 if (keyMap[key]) {
  resetAll();
  ele.innerText += event.key;
  ele.style.fontSize = "23px";
  keyMap[key].style.backgroundColor = "rgba(240,184,184,1)";

 }
})

let sp = document.querySelector("#sp");
document.addEventListener('keydown', (e) => {
 if (e.key == " ") {
  ele.innerHTML += "&nbsp;";
  sp.style.backgroundColor = "rgba(184, 240, 205, 1)";
 }
})