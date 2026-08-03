// ==========================
// PASSWORD SYSTEM
// ==========================

function checkPassword(){

const password=document.getElementById("password").value.trim();

const message=document.getElementById("message");

if(password==="ApiMeriBoss"){

message.style.color="green";

message.innerHTML="🎉 Welcome Queen! Surprise Unlock Ho Raha Hai...";

setTimeout(startLoading,1000);

}

else if(password==="Api"){

message.style.color="#ff1493";

message.innerHTML="😄 Itna aasaan password nahi hai coach! Hint: Api 👑";

}

else if(password==="ILoveMyApi"){

message.style.color="#ff1493";

message.innerHTML="🥹 Awww... Kitna pyara password! Lekin ye wala nahi ❤️";

}

else{

message.style.color="red";

message.innerHTML="❌ Wrong Password 😜 Ek aur try karo.";

}

}

// ==========================
// LOADING SCREEN
// ==========================

function startLoading(){

document.querySelector(".login-box").classList.add("hidden");

document.getElementById("loadingScreen").classList.remove("hidden");

let progress=0;

let bar=document.getElementById("progress");

let timer=setInterval(function(){

progress++;

bar.style.width=progress+"%";

if(progress>=100){

clearInterval(timer);

document.getElementById("loadingScreen").classList.add("hidden");

document.getElementById("birthdayPage").classList.remove("hidden");

}

},30);

}
// ==========================
// CAKE & CANDLES
// ==========================

function cutCake(){

alert("🎂 Cake Successfully Cut!\n\nHappy Birthday Api ❤️🎉");

createConfetti();

}

function blowCandles(){

alert("🕯 Make a Wish... ✨\n\nMay Allah accept all your duas. 🤲❤️");

createConfetti();

}

// ==========================
// GIFT
// ==========================

function openGift(){

const gift=document.getElementById("giftMessage");

gift.innerHTML=`

<h2>🎁 Surprise ❤️</h2>

<p>

Dear Api 🤗<br><br>

Thank you for always supporting me.<br>

You are the best sister in the whole world. 🌍❤️<br><br>

✨ Happy Birthday ✨

</p>

`;

createConfetti();

showHearts();

}

// ==========================
// FINAL SURPRISE
// ==========================

function showSurprise(){

const box=document.getElementById("surpriseMessage");

box.innerHTML=`

<h2>🥹❤️</h2>

<p>

No matter what happens...

You will always be my favourite Api.

🤗💖

</p>

`;

showHearts();

createConfetti();

}

// ==========================
// VIRTUAL HUG
// ==========================

function virtualHug(){

alert("🤗 Sending a BIG Virtual Hug To My Lovely Api ❤️");

createConfetti();

showHearts();

}
// ==========================
// FLOATING HEARTS
// ==========================

function showHearts(){

for(let i=0;i<20;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(function(){

heart.remove();

},6000);

}

}

// ==========================
// CONFETTI
// ==========================

function createConfetti(){

for(let i=0;i<35;i++){

let confetti=document.createElement("div");

confetti.className="confetti";

confetti.innerHTML="🎊";

confetti.style.left=Math.random()*100+"vw";

confetti.style.animationDuration=(2+Math.random()*2)+"s";

document.body.appendChild(confetti);

setTimeout(function(){

confetti.remove();

},5000);

}

}

// ==========================
// BALLOONS
// ==========================

function createBalloon(){

let balloon=document.createElement("div");

balloon.className="balloon";

balloon.innerHTML="🎈";

balloon.style.left=Math.random()*100+"vw";

balloon.style.animationDuration=(8+Math.random()*4)+"s";

document.body.appendChild(balloon);

setTimeout(function(){

balloon.remove();

},12000);

}

// Har 3 second baad ek naya balloon
setInterval(createBalloon,3000);
// ==========================
// WELCOME ANIMATION
// ==========================

window.onload=function(){

console.log("🎂 Birthday Surprise V2 Loaded Successfully ❤️");

};

// ==========================
// AUTO HEARTS
// ==========================

setInterval(function(){

if(!document.getElementById("birthdayPage").classList.contains("hidden")){

showHearts();

}

},12000);

// ==========================
// ENTER KEY SUPPORT
// ==========================

document.addEventListener("DOMContentLoaded",function(){

const input=document.getElementById("password");

if(input){

input.addEventListener("keypress",function(event){

if(event.key==="Enter"){

checkPassword();

}

});

}

});

// ==========================
// FINAL CONSOLE MESSAGE
// ==========================

console.log("🚀 Version 2 Ready ❤️");
