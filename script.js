const loader=document.getElementById("loader");
const popup=document.getElementById("musicPopup");
const music=document.getElementById("bgMusic");

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.display="none";

popup.style.display="flex";

},3000);

});

document.getElementById("playMusic").onclick=()=>{

music.play();

popup.style.display="none";

};

document.getElementById("skipMusic").onclick=()=>{

popup.style.display="none";

};

// ================= LETTER =================

const openBtn=document.getElementById("openBtn");

const section=document.getElementById("letterSection");

const envelope=document.querySelector(".envelope");

const typing=document.getElementById("typingText");

const continueBtn=document.getElementById("continueBtn");

const message=`Hi... ❤️

I've wanted to tell you something for a long time.

Every time we talked...

You somehow made my day a little better.

Maybe you don't even know it...

But you became someone very special to me.

So...

Can I ask you one small question? 🌸`;

openBtn.onclick=()=>{

section.style.display="flex";

section.scrollIntoView({

behavior:"smooth"

});

setTimeout(()=>{

envelope.classList.add("open");

},400);

setTimeout(typeMessage,1200);

};

function typeMessage(){

let i=0;

typing.innerHTML="";

const timer=setInterval(()=>{

typing.innerHTML+=message.charAt(i);

i++;

if(i>=message.length){

clearInterval(timer);

continueBtn.style.display="block";

}

},35);

}

// ================= PROPOSAL =================

const proposal=document.getElementById("proposalSection");

continueBtn.onclick=()=>{

proposal.style.display="flex";

proposal.scrollIntoView({

behavior:"smooth"

});

};

const funny=document.getElementById("funnyText");

const yes=document.getElementById("yesBtn");

const no=document.getElementById("noBtn");

const texts=[

"Are you sure? 🥺",

"Think again ❤️",

"I'll wait... 🌸",

"Maybe YES? 😌",

"You almost caught me 😂",

"Please? 💖",

"One tiny chance? 🌹",

"Still trying? 😆"

];

let clickCount=0;

function moveNoButton(){

clickCount++;

const area=document.querySelector(".proposal-buttons");

const maxX=area.clientWidth-150;

const maxY=area.clientHeight-70;

const x=Math.random()*maxX;

const y=Math.random()*maxY;

no.style.left=x+"px";

no.style.top=y+"px";

no.style.right="auto";

funny.innerHTML=texts[clickCount%texts.length];

}

// 💻 PC
no.addEventListener("mouseenter",moveNoButton);

// 📱 Mobile
no.addEventListener("touchstart",(e)=>{

e.preventDefault();

moveNoButton();

});

// ================= SUCCESS PAGE =================

const success=document.getElementById("successSection");

yes.onclick=()=>{

proposal.style.display="none";

success.style.display="flex";

success.scrollIntoView({

behavior:"smooth"

});

// Change Music





};

function createHearts(){

const container=document.getElementById("heartContainer");

for(let i=0;i<70;i++){

const heart=document.createElement("span");

heart.innerHTML=["❤️","💕","💖","🌸"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(4+Math.random()*3)+"s";

heart.style.fontSize=(20+Math.random()*30)+"px";

container.appendChild(heart);

setTimeout(()=>heart.remove(),7000);

}

}

function createConfetti(){

const colors=[

"#ff4f8b",

"#ffd54f",

"#00e676",

"#40c4ff",

"#ba68c8"

];

const container=document.getElementById("confettiContainer");

for(let i=0;i<180;i++){

const piece=document.createElement("span");

piece.style.left=Math.random()*100+"%";

piece.style.background=colors[Math.floor(Math.random()*colors.length)];

piece.style.animationDuration=(3+Math.random()*2)+"s";

piece.style.animationDelay=Math.random()+"s";

container.appendChild(piece);

setTimeout(()=>piece.remove(),6000);

}

}

document.getElementById("celebrateBtn").onclick=()=>{

createHearts();

createConfetti();

};

// ================= MESSAGE BUTTON =================

document.getElementById("messageBtn").onclick = () => {

    window.open(
        "https://instagram.com/rajveer._94",
        "_blank"
    );

};

