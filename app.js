let quran = [];

const list = document.getElementById("surahList");
const ayahsDiv = document.getElementById("ayahs");
const title = document.getElementById("title");
const player = document.getElementById("player");
const search = document.getElementById("search");

fetch("quran.json")
.then(r => r.json())
.then(data => {
    quran = data;
    renderSurahs();
});

function renderSurahs(){

list.innerHTML = "";

quran.forEach((s,i)=>{

let div = document.createElement("div");

div.className = "surah";

div.innerText = s.name;

div.onclick = ()=> openSurah(i);

list.appendChild(div);

});

}

function openSurah(i){

const s = quran[i];

title.innerText = s.name;

ayahsDiv.innerHTML = "";

s.ayahs.forEach((a,idx)=>{

let div = document.createElement("div");

div.className = "ayah";

div.id = "a"+idx;

div.innerText = a;

ayahsDiv.appendChild(div);

});

player.src =
"https://server8.mp3quran.net/minsh/" + s.id + ".mp3";

player.play();

player.ontimeupdate = ()=>{

let step = player.duration / s.ayahs.length;

let index = Math.floor(player.currentTime / step);

highlight(index);

};

localStorage.setItem("last", s.name);

}

function highlight(i){

document.querySelectorAll(".ayah")
.forEach(a=>a.classList.remove("active"));

let el = document.getElementById("a"+i);

if(el){
el.classList.add("active");
el.scrollIntoView({behavior:"smooth",block:"center"});
}

}

search.addEventListener("input",()=>{

let v = search.value;

let filtered = quran.filter(s=>s.name.includes(v));

list.innerHTML = "";

filtered.forEach(s=>{

let div=document.createElement("div");

div.className="surah";

div.innerText=s.name;

div.onclick=()=> openSurah(quran.indexOf(s));

list.appendChild(div);

});

});

document.getElementById("dark").onclick = ()=>{

document.body.classList.toggle("dark");

};

window.onload = ()=>{

let last = localStorage.getItem("last");

if(last){

title.innerText = "آخر سورة: " + last;

}

};