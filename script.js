function yes(){
window.location.href="home.html";
}

function no(){
alert("Oops! This website is only for the Birthday Baby 🎂💖");
}

function checkVideoUnlock(){

const unlockDate = new Date("February 26, 2026 12:00:00").getTime(); // CHANGE DATE
const now = new Date().getTime();

const message = document.getElementById("message");
const video = document.getElementById("video");

if(!message || !video) return;

if(now >= unlockDate){
video.style.display="block";
message.innerText="Your surprise is ready 💖";
}
else{
message.innerText="Come back on the special time for your surprise ⏳";
}
}

window.onload = checkVideoUnlock;