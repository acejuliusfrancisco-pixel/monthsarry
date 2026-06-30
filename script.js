function start(){
document.getElementById("intro").style.display="none";
document.getElementById("main").style.display="block";
}

function scrollToSection(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}
let current = 1;

function nextPage(){

    document.getElementById("page"+current)
        .classList.remove("active");

    current++;

    document.getElementById("page"+current)
        .classList.add("active");

}

function openLetter(){
    const box = document.getElementById("letterBox");

    if(box.style.display === "block"){
        box.style.display = "none";
    } else {
        box.style.display = "block";
    }
}

function start(){

    document.getElementById("intro").style.display="none";
    document.getElementById("main").style.display="block";

    document.getElementById("song").play();
}

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-20px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },5000);

},500);

/* reasons */
const reasons = [
    "💖 I love the way you laugh.",
    "🌸 You always make my day brighter.",
    "🥹 Your hugs feel like home.",
    "❤️ I still get butterflies every time I see you as in.",
    "✨ You make ordinary moments unforgettable.",
    "😊 Your smile and eyes is my favorite sight.",
    "💕 You always know how to make me feel better.",
    "🌎 You make my world feel complete.",
    "💌 I love the way you making me laugh beb",
    "🌷 the way you headlock me beb"
];

function newReason(){

    const reason = document.getElementById("reason");

    reason.classList.remove("show");

    void reason.offsetWidth;

    reason.innerHTML =
        reasons[Math.floor(Math.random()*reasons.length)];

    reason.classList.add("show");
}
const song = document.getElementById("song");

function toggleMusic(){

    if(song.paused){

        song.play();
        musicBtn.innerHTML="🎵 Pause Our Song";

    }else{

        song.pause();
        musicBtn.innerHTML="▶️ Play Our Song";

    }

}

/* envelope */
function openLetter(){
document.getElementById("letterBox").style.display="block";
}

/* final */
function final(){
    const screen = document.getElementById("finalScreen");
    screen.style.display = "flex";

    // floating hearts burst
    for(let i=0;i<25;i++){
        const heart = document.createElement("div");
        heart.className = "final-heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";

        screen.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

/* optional popup support */
function closeImg(){
document.getElementById("popup").style.display="none";
}
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            card.classList.add("show");
        }

    });

});
const images = document.querySelectorAll(".polaroid img");

images.forEach(img => {
    img.addEventListener("click", function () {
        document.getElementById("popupImg").src = this.src;
        document.getElementById("popup").style.display = "flex";
    });
});