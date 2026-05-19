class MusicPlayer {

constructor(){
this.audio = new Audio();


this.songs = [

{title:"Majboor",artist:"Zoha Waseem & Shehryar Rehman",src:"music/ankho.mp3",cover:"images/ankho.jpeg",category:"Romantic"},

{title:"Chod Diya Wo Rasta...",artist:"Arijit Singh",src:"music/chod diya wo rasta.mp3",cover:"images/chor diya.jpeg",category:"Sad"},

{title:"295",artist:"Sidhu Moosewala",src:"music/295.mp3",cover:"images/download.jpeg",category:"Aggressive"},

{title:"Ehd e Wafa (OST)",artist:"Rahat Fateh Ali Khan",src:"music/ehd e wafa.mp3",cover:"images/ehd e wafa.jpeg",category:"Agressive"},

{title:"Hashr e Wahashat",artist:"Nusrat Fateh Ali Khan",src:"music/hashar.mp3",cover:"images/hashr.jpeg",category:"Qawwali"},

{title:"Kahani Suno",artist:"Kaifi Khalil",src:"music/kahani suno.mp3",cover:"images/kahani.jpeg",category:"Romantic"},

{title:"Kali Kali Zulfo...",artist:"Nusrat Fateh Ali Khan",src:"music/Kali Kali Zulfon ke.mp3",cover:"images/kali kali.jpeg",category:"Qawwali"},

{title:"Kaly Je Libas De Shouqe...",artist:"KAKA",src:"music/kaly libas.mp3",cover:"images/kaly libas.jpeg",category:"Punjabi"},

{title:"Mujhy Piyar Hua Tha",artist:"Kaifi Khalil",src:"music/piyar howa hai.mp3",cover:"images/piyar howa hai.jpeg",category:"Romantic"},

{title:"Sajna",artist:"Yashal Shahid",src:"music/sajna.mp3",cover:"images/sajna.jpeg",category:"Sad"},

{title:"Tumhy Dil Lagi",artist:"Rahat Fateh Ali Khan",src:"music/Tumhe Dillagi.mp3",cover:"images/tumhy dil lagi.jpeg",category:"Qawwali"},

{title:"Na Chero Hamy...",artist:"Nusrat Fateh Ali Khan",src:"music/nch.mp3",cover:"images/nch.jpeg",category:"Qawwali"},

{title:"Zaroori Tha...",artist:"Rahat Fateh Ali Khan",src:"music/zta.mp3",cover:"images/zta.jpeg",category:"Sad"}

];



this.categories=["All","Romantic","Sad","Aggressive","Qawwali","Punjabi","Favorites"];

this.currentCategory="All";
this.index=0;
this.isPlaying=false;
this.favorites=[];
this.waveBars=[];

this.init();
}

init(){
this.createFilters();
this.renderSongs();
this.createWave();
this.animateWave();
this.bind();
this.play(0); // 🔥 important fix (background + first song load)
}

/* FILTERS */
createFilters(){
let f=document.getElementById("filters");
f.innerHTML="";

this.categories.forEach(cat=>{
let btn=document.createElement("button");
btn.innerText=cat;

btn.onclick=()=>{
this.currentCategory=cat;
document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
this.renderSongs();
};

f.appendChild(btn);
});
}

/* SONG LIST */
renderSongs(){
let list=document.getElementById("playlist");
list.innerHTML="";

this.songs.forEach((s,i)=>{

if(this.currentCategory!="All" && this.currentCategory!="Favorites" && s.category!==this.currentCategory) return;
if(this.currentCategory==="Favorites" && !this.favorites.includes(i)) return;

list.innerHTML+=`
<div class="song" data-i="${i}">
<img src="${s.cover}">
<div>
<b>${s.title}</b><br>
<small>${s.artist}</small>
</div>
<div class="fav" data-f="${i}">
<i class="fa fa-heart ${this.favorites.includes(i)?"active":""}"></i>
</div>
</div>
`;
});
}

/* EVENTS */
bind(){

let lastClick=0;
let prevClick=0;

/* PLAY / PAUSE + +10s */
document.getElementById("playPauseBtn").onclick=()=>{
let now=Date.now();

if(now-lastClick<300){
this.seek(10);
}else{
this.toggle();
}

lastClick=now;
};

/* NEXT */
document.getElementById("nextBtn").onclick=()=>this.next();

/* PREV + -10s */
document.getElementById("prevBtn").onclick=()=>{
let now=Date.now();

if(now-prevClick<300){
this.seek(-10);
}else{
this.prev();
}

prevClick=now;
};

/* PLAYLIST CLICK */
document.getElementById("playlist").onclick=(e)=>{

let fav=e.target.closest(".fav");
if(fav){
this.toggleFav(parseInt(fav.dataset.f));
return;
}

let song=e.target.closest(".song");
if(song){
this.play(parseInt(song.dataset.i));
}
};

this.audio.onended=()=>this.next();
/* EXTRA BUTTONS FIX */
document.getElementById("back10").onclick = () => {
this.seek(-10);
};

document.getElementById("forward10").onclick = () => {
this.seek(10);
};
}

/* PLAY */
play(i){
this.index=i;
let s=this.songs[i];

this.audio.src=s.src;
this.audio.play();
this.isPlaying=true;

document.getElementById("songTitle").innerText=s.title;
document.getElementById("artistName").innerText=s.artist;
document.getElementById("albumArt").src=s.cover;

/* BG FIX */
document.getElementById("bg").style.backgroundImage =
`url('${s.cover}')`;

document.querySelectorAll(".song").forEach((el,ind)=>{
el.classList.toggle("active",ind===i);
});

this.updateBtn();
}

/* SEEK FIX */
seek(sec){
this.audio.currentTime += sec;
if(this.audio.currentTime<0) this.audio.currentTime=0;
if(this.audio.currentTime>this.audio.duration) this.audio.currentTime=this.audio.duration;
}

/* FAVORITE */
toggleFav(i){
if(this.favorites.includes(i)){
this.favorites=this.favorites.filter(x=>x!==i);
}else{
this.favorites.push(i);
}
this.renderSongs();
setTimeout(() => this.highlightActive(), 50);
}
highlightActive(){
document.querySelectorAll(".song").forEach((el,i)=>{
el.classList.toggle("active", i === this.index);
});
}

/* PLAY PAUSE */
toggle(){
if(this.isPlaying) this.audio.pause();
else this.audio.play();

this.isPlaying=!this.isPlaying;
this.updateBtn();
}

updateBtn(){
document.getElementById("playPauseBtn").innerHTML=
this.isPlaying?'<i class="fa fa-pause"></i>':'<i class="fa fa-play"></i>';
}

/* NEXT / PREV */
next(){
this.index=(this.index+1)%this.songs.length;
this.play(this.index);
}

prev(){
this.index=(this.index-1+this.songs.length)%this.songs.length;
this.play(this.index);
}

/* WAVE */
createWave(){
let w=document.getElementById("wave");
w.innerHTML="";
for(let i=0;i<40;i++){
let b=document.createElement("div");
b.classList.add("bar");
w.appendChild(b);
this.waveBars.push(b);
}
}

animateWave(){
setInterval(()=>{
this.waveBars.forEach(b=>{
b.style.height=this.isPlaying?(Math.random()*40+10)+"px":"10px";
});
},120);
}

}

document.addEventListener("DOMContentLoaded",()=>new MusicPlayer());