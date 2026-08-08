// =========================================
// FOR CHACKY ❤️ V4
// PART 1
// =========================================

// ---------- ELEMENTS ----------

const music=document.getElementById("music");

const petals=document.getElementById("petals");

const hearts=document.getElementById("hearts");

const intro=document.getElementById("introScreen");

const question=document.getElementById("questionScreen");

const calendar=document.getElementById("calendarScreen");

const envelope=document.getElementById("envelopeScreen");

const letter=document.getElementById("letterScreen");

const ending=document.getElementById("endingScreen");

const startBtn=document.getElementById("startBtn");

const yesBtn=document.getElementById("yesBtn");

const noBtn=document.getElementById("noBtn");

const message=document.getElementById("message");

// ---------- DATA ----------

let musicStarted=false;

let yesScale=1;

let selectedDate="";

let selectedTime="";

let currentMessage=0;

const messages=[

"🥺 Please?",

"🌷 Think again...",

"❤️ Pretty please...",

"☕ One coffee?",

"🥹 It'll be fun...",

"🤎 Come on...",

"🌸 Don't break my heart...",

"✨ You know you want to...",

"🥰 Press YES ❤️"

];

// ---------- START ----------

startBtn.addEventListener("click",()=>{

playMusic();

show(question);

});

// ---------- MUSIC ----------

function playMusic(){

if(musicStarted)return;

musicStarted=true;

music.volume=0;

music.play().catch(()=>{});

let volume=0;

const fade=setInterval(()=>{

volume+=0.02;

if(volume>=0.45){

volume=0.45;

clearInterval(fade);

}

music.volume=volume;

},120);

}

// ---------- SCREEN SWITCH ----------

function hideAll(){

intro.classList.add("hidden");

question.classList.add("hidden");

calendar.classList.add("hidden");

envelope.classList.add("hidden");

letter.classList.add("hidden");

ending.classList.add("hidden");

}

function show(screen){

hideAll();

screen.classList.remove("hidden");

}

// ---------- FALLING TULIPS ----------

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌷";

petal.style.left=Math.random()*100+"%";

petal.style.fontSize=(18+Math.random()*18)+"px";

petal.style.animationDuration=(5+Math.random()*5)+"s";

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},9000);

}

setInterval(createPetal,700);

// ---------- HEARTS ----------

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","🤎","🌷","✨"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(18+Math.random()*20)+"px";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}
// =========================================
// PART 2
// QUESTION PAGE
// =========================================

yesBtn.addEventListener("click",()=>{

show(calendar);

});

function moveNo(){

const area=document.querySelector(".buttons");

const maxX=area.clientWidth-noBtn.offsetWidth;

const maxY=area.clientHeight-noBtn.offsetHeight;

const x=Math.random()*maxX;

const y=Math.random()*maxY;

noBtn.style.left=x+"px";

noBtn.style.top=y+"px";

message.innerHTML=messages[currentMessage];

currentMessage++;

if(currentMessage>=messages.length){

currentMessage=0;

}

yesScale+=0.08;

yesBtn.style.transform=`scale(${yesScale})`;

createHeart();

}

noBtn.addEventListener("mouseenter",moveNo);

noBtn.addEventListener("touchstart",(e)=>{

e.preventDefault();

moveNo();

});

// =========================================
// CALENDAR PAGE
// =========================================

const datePicker=document.getElementById("datePicker");

const timeButtons=document.querySelectorAll(".timeBtn");

timeButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

if(datePicker.value===""){

alert("Please choose a date first ❤️");

return;

}

selectedDate=datePicker.value;

selectedTime=btn.dataset.time;

show(envelope);

});

});
// =========================================
// PART 3
// ENVELOPE + LETTER
// =========================================

const envelopeIcon=document.getElementById("envelope");

const letterText=document.getElementById("letterText");

envelopeIcon.addEventListener("click",()=>{

show(letter);

startLetter();

});

function startLetter(){

const text=`Dear Chacky 🤎,

Thank you for pressing YES.

I know this website isn't perfect,
but I made it with all my heart.
and i really miss you hope we get back together
like we used to be i really want to see you and spend time with you again.
I LOVE YOU SO MUCH MORE ❤️
And
I can't wait for

${selectedDate}

at

${selectedTime}.

I hope we laugh,
eat good food,
make memories,
and enjoy every second together.

See you soon ❤️`;

letterText.innerHTML="";

let i=0;

const typing=setInterval(()=>{

letterText.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(typing);

setTimeout(showEnding,2000);

}

},35);

}

// =========================================
// ENDING
// =========================================

function showEnding(){

show(ending);

document.getElementById("summary").innerHTML=

`📅 ${selectedDate}<br><br>

🕒 ${selectedTime}<br><br>

I'm already excited ❤️`;

}
// =========================================
// EXTRA
// DATE CHOICE BUTTONS
// =========================================

const choices=document.querySelectorAll(".dateChoice");

choices.forEach(choice=>{

choice.addEventListener("click",()=>{

createHeart();

createHeart();

createHeart();

alert(
`❤️ Perfect!\n\n${choice.innerText} it is!\n\nSee you on ${selectedDate} (${selectedTime}) 🤎`
);

});

});
