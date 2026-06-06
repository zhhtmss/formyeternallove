

/* ==========================
CONFIG
Легко меняется текст
========================== */

const LOVE_MESSAGE =

"Иногда самые красивые путешествия начинаются далеко среди звёзд... А потом приводят к одному человеку ❤️";



/* ==========================
CANVAS SPACE
========================== */

const canvas =
document.getElementById("space");

const ctx =
canvas.getContext("2d");

let w;
let h;

function resize(){

w=
canvas.width=
window.innerWidth;

h=
canvas.height=
window.innerHeight;

}

resize();

window.addEventListener(
"resize",
resize
);



/* ==========================
STARS
========================== */

const stars=[];

const STAR_COUNT=450;


for(
let i=0;
i<STAR_COUNT;
i++
){

stars.push({

x:
(Math.random()-0.5)*w,

y:
(Math.random()-0.5)*h,

z:
Math.random()*w

});

}



/* ==========================
DRAW SPACE
========================== */

function animateSpace(){

ctx.clearRect(
0,
0,
w,
h
);

for(
let star of stars
){

star.z-=8;

if(
star.z<=1
){

star.z=w;

}

const k=
128/star.z;

const px=
star.x*k+w/2;

const py=
star.y*k+h/2;

const size=
(1-star.z/w)*3;

ctx.fillStyle=
"white";

ctx.beginPath();

ctx.arc(
px,
py,
size,
0,
Math.PI*2
);

ctx.fill();

}


requestAnimationFrame(
animateSpace
);

}

animateSpace();



/* ==========================
SCENES
========================== */

const scenes=
document.querySelectorAll(".scene");

let current=0;


function showScene(index){

scenes.forEach(
s=>s.classList.remove("active")
);

scenes[index]
.classList.add("active");

}


showScene(0);



/* ==========================
TIMELINE
========================== */

setTimeout(()=>{

showScene(0);

document
.getElementById("dateText")
.classList.add("zoomed");

createHeartRain();

},5000);



setTimeout(()=>{

showScene(1);

typeWriter();

},11000);



setTimeout(()=>{

showScene(2);

},17000);




/* ==========================
TYPEWRITER
========================== */

function typeWriter(){

const target=
document.getElementById(
"typingText"
);

let i=0;

function write(){

if(
i<LOVE_MESSAGE.length
){

target.innerHTML+=
LOVE_MESSAGE[i];

i++;

setTimeout(
write,
45
);

}

}

write();

}



/* ==========================
HEARTS
========================== */

const hearts=
document.getElementById(
"hearts"
);

function createHeart(){

const el=
document.createElement(
"div"
);

el.className=
"heart";

el.innerHTML="❤";

el.style.left=
Math.random()*100+
"%";

el.style.bottom="-50px";

el.style.animationDuration=

4+
Math.random()*4+
"s";

hearts.appendChild(el);

setTimeout(()=>{

el.remove();

},8000);

}


function createHeartRain(){

setInterval(()=>{

createHeart();

},200);

}



/* ==========================
SECRET BUTTON
========================== */

document
.getElementById(
"secretBtn"
)

.addEventListener(
"click",
()=>{

document
.getElementById(
"hiddenMessage"
)

.classList.add(
"show"
);

}
);
