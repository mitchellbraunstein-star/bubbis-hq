const $ = id => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

// HERO CAPTIONS
const captions = [
  "Bubbis HQ: where chaos lives rent-free.",
  "Official photo. Dog still main character.",
  "Taken moments before someone needed a snack.",
  "Festive ✔ Cozy ✔ Slightly unhinged ✔",
  "Compression socks not pictured (but implied)."
];

const dogThoughts = [
  "I deserve more treats.",
  "This is my family now.",
  "Someone rang the doorbell, didn’t they?",
  "I saw Santa. Didn’t trust him.",
  "I run this house."
];

let cap = 0, treeClicks = 0;

function newCaption(){
  cap = (cap + 1) % captions.length;
  $("heroLabel").textContent = captions[cap];
}

$("heroImg").onclick = newCaption;
$("newCaptionBtn").onclick = newCaption;

$("toggleBubbleBtn").onclick = () => {
  const b = $("dogBubble");
  if (b.style.display === "block") {
    b.style.display = "none";
  } else {
    b.textContent = dogThoughts[Math.floor(Math.random()*dogThoughts.length)];
    b.style.display = "block";
  }
};

$("treeZone").onclick = () => {
  treeClicks++;
  if (treeClicks >= 7){
    $("heroLabel").textContent = "🎁 EASTER EGG UNLOCKED";
    $("dogBubble").textContent = "I knew you’d find this.";
    $("dogBubble").style.display = "block";
    treeClicks = 0;
  }
};

// OOPS COUNTER
const OOPS_KEY = "oops";
const lines = [
  "Laundry has entered the chat.",
  "Compression socks remain innocent.",
  "We pretend this never happened.",
  "Hydration was a mistake."
];

function getOops(){ return Number(localStorage.getItem(OOPS_KEY) || 0); }
function setOops(n){
  localStorage.setItem(OOPS_KEY, n);
  $("oopsCount").textContent = n;
  $("oopsRoast").textContent = n ? lines[Math.floor(Math.random()*lines.length)] : "";
}
setOops(getOops());

$("oopsBtn").onclick = () => setOops(getOops()+1);
$("oopsUndoBtn").onclick = () => setOops(Math.max(0,getOops()-1));
$("oopsResetBtn").onclick = () => setOops(0);

// NUBBY STATUS
const NUBBY_KEY = "nubby";
function renderNubby(p){
  p = Math.max(0,Math.min(100,p));
  localStorage.setItem(NUBBY_KEY,p);
  $("nubbyPct").textContent = p;
  $("nubbyFill").style.width = p+"%";
  $("nubbyMsg").textContent =
    p<50?"Loading…":
    p<75?"Almost there…":
    p<100?"Final preparations…":
    "READY 🚨";
}

renderNubby(Number(localStorage.getItem(NUBBY_KEY)||87));
$("nubbyBoostBtn").onclick = ()=>renderNubby(Number($("nubbyPct").textContent)+1);
$("nubbyResetBtn").onclick = ()=>renderNubby(87);
$("nubbySetBtn").onclick = ()=>{
  const v = prompt("Set %:");
  if(v!==null) renderNubby(Number(v));
};