const loader=document.getElementById("loader");

window.onload=()=>{

setTimeout(()=>{

loader.style.display="none";

},3000);


}
function openLetter(){

document.getElementById("letter").style.display="block";

window.scrollTo({

top:document.getElementById("letter").offsetTop,

behavior:"smooth"

});

}

const message="To My Beautiful Baby J ❤️";

let i=0;

function type(){

if(i<message.length){

document.getElementById("typing").innerHTML+=message.charAt(i);

i++;

setTimeout(type,120);

}

}

type();

document.getElementById("openBtn").onclick=function(){

document.getElementById("letter").style.display="block";

document.getElementById("music").play();

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

}


function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.classList.add("floating-heart");

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*30)+"px";

    heart.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,400);
/* ========= FALLING ROSES ========= */

function createRose(){

const rose=document.createElement("div");

rose.innerHTML="🌹";

rose.classList.add("rose");

rose.style.left=Math.random()*100+"vw";

rose.style.fontSize=(25+Math.random()*25)+"px";

rose.style.animationDuration=(8+Math.random()*6)+"s";

document.body.appendChild(rose);

setTimeout(()=>{

rose.remove();

},14000);

}

setInterval(createRose,900);


function sparkle(){

const star=document.createElement("div");

star.innerHTML="✨";

star.classList.add("sparkle");

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize=(10+Math.random()*20)+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},3000);

}

setInterval(sparkle,300);
/* ===========================
      STARS
=========================== */

for(let i=0;i<120;i++){

let star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

document.getElementById("stars").appendChild(star);

}
/* ===========================
      LOVE MESSAGES
=========================== */

const messages=[

"I Love You ❤️",

"Forgive Me ❤️",

"You Mean Everything ❤️",

"Baby J ❤️",

"My Forever ❤️",

"Our Story Continues ❤️"

];

function floatingText(){

let text=document.createElement("div");

text.className="loveText";

text.innerHTML=messages[Math.floor(Math.random()*messages.length)];

text.style.left=Math.random()*90+"vw";

text.style.fontSize=(18+Math.random()*12)+"px";

document.body.appendChild(text);

setTimeout(()=>{

text.remove();

},9000);

}

setInterval(floatingText,2000);
function openGift(){

alert("❤️ Surprise! Keep scrolling... The best part is still coming ❤️");

}

const letter=`My Dearest Baby J,

Thank you for opening this page.

I know I hurt you.

I know words alone cannot erase everything.

But I wanted to tell you that every memory we've created means the world to me.

If you'll allow me, I'd love the chance to keep growing and becoming a better person.

No matter what happens, thank you for every smile, every laugh, and every beautiful moment.

With love,

Moha ❤️`;

let index=0;

index=0;
document.getElementById("typedLetter").innerHTML="";
typeLetter();

function typeLetter(){

const area=document.getElementById("typedLetter");

if(index<letter.length){

area.innerHTML+=letter.charAt(index);

index++;

setTimeout(typeLetter,45);

}

}
/* ==========================
       MOVIE INTRO
========================== */

const introLines=[

"Every love story has chapters...",

"Some are filled with laughter...",

"Some are filled with mistakes...",

"But every chapter deserves to be read...",

"This is my heart...",

"For You ❤️"

];

let introIndex=0;

const introText=document.getElementById("introText");

function introTyping(){

introText.innerHTML="";

let text=introLines[introIndex];

let i=0;

let typing=setInterval(()=>{

introText.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(typing);

setTimeout(nextIntro,1800);

}

},70);

}

function nextIntro(){

introIndex++;

if(introIndex<introLines.length){

introTyping();

}else{

document.getElementById("continueBtn").style.display="block";

}

}

introTyping();

document.getElementById("continueBtn").onclick=function(){

document.getElementById("intro").style.opacity="0";

setTimeout(()=>{

document.getElementById("intro").style.display="none";

},1500);

}
document.addEventListener("mousemove",(e)=>{

let sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.className="cursorSparkle";

sparkle.style.left=e.pageX+"px";

sparkle.style.top=e.pageY+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},1000);

});
/* ==========================
      STORY BOOK
========================== */

const pages=document.querySelectorAll(".page");

let currentPage=0;

document.getElementById("nextPage").onclick=function(){

pages[currentPage].classList.remove("active");

currentPage++;

if(currentPage>=pages.length){

currentPage=0;

}

pages[currentPage].classList.add("active");

}
const quotes=[

"Thank you for every smile ❤️",

"You are one of my greatest blessings 🌹",

"My favorite place is wherever you are ❤️",

"Every memory with you is priceless 💖",

"I'll always appreciate the time we've shared 💕",

"You'll always have a special place in my heart ❤️"

];

let q=0;

setInterval(()=>{

document.getElementById("quoteBox").innerHTML=quotes[q];

q++;

if(q>=quotes.length){

q=0;

}

},4000);
const music = document.getElementById("bgMusic");

// Start music after the user's first click
document.addEventListener("click", () => {
    music.play().catch(() => {});
}, { once: true });