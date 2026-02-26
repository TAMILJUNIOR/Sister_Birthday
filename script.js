function yes(){
window.location.href="home.html";
}

function no(){
alert("Oops! This website is only for the Birthday Baby 🎂💖");
}

// Show video immediately
function checkVideoUnlock(){
const message = document.getElementById("message");
const video = document.getElementById("video");

if(!message || !video) return;

video.style.display="block";
message.innerText="Your surprise is ready 💖";
}

window.onload = checkVideoUnlock;