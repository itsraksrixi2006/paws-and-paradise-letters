// script.js
// Final JS for "Rixi’s Love Letters — Paws & Paradise"
// (All 20 compact messages included; case-insensitive name matching)

// ---------------- Messages (exact text you provided) ----------------
const messages = {
  "sherlly": `Nee en life-oda biggest blessing ma 🤍. When life broke, you stayed — not just for the happy parts, but through my worst versions too. You became my constant, my anchor, my safe space. Your jokes, your energy, your presence — everything felt like home. You didn’t walk away when I had nothing to give, and that’s why you’ll always be irreplaceable 🫂✨.`,
  "joshva": `You’re my favourite human da 💫. Nee pesuna calm aa feel agum, nee irundha life light aa thonum. No drama, just steady understanding and peace. Your presence is like a reset — pure comfort and realness 🤍. You’re someone I never want to lose ✨.`,
  "priyanga": `My little sister, my softest corner 💖. You bring warmth, chaos, and comfort all at once. Even without words, you always understand me. Nee irundha world calm aa irukum. I love you endlessly, my little sunshine 🤍✨.`,
  "jerry": `From senior → brother → secret keeper — you became every form of comfort 😌. You matched my energy in every phase and stayed. Un advice la maturity, laughter la vibe. You’re not just a senior; you’re my trusted constant 💫.`,
  "suganthi": `Soul connection ah irukku namakulla 💫. You stayed even in silence, even when life was heavy. Your presence heals — soft, real, and steady. You came as a person, but turned into peace 💗🌙.`,
  "monisha": `You’ve always been calm in my storm 🕊️. You saw my tired and broken phases and still stayed. Your quiet belief and patience taught me what real friendship is 🤍✨.`,
  "swetha": `No dramatic story — just presence that feels enough 😝💕. You never judged, never left, and made even silent days feel lighter. My little dose of joy and chaos 💫.`,
  "renuga": `Sunshine in human form ☀️. You stayed even when things weren’t bright. Un positivity la magic iruku — you made my darker days glow. One highlight of my life 😌🤍.`,
  "suryadevi": `You’re warmth in its purest sense 🔥. Even when I couldn’t speak, you made things feel light again. You never left during my hardest days — that’s true love and loyalty ✨🤍.`,
  "wasima": `Nee oru walking comfort da 💗. You didn’t fix me — you stayed beside me. Your presence feels like a soft hug after a long day 🕊️. Pure peace 🤍.`,
  "yuvasri": `You care quietly but deeply 🤍. You stood by me even when I wasn’t my best. That loyalty and gentle presence mean more than words ✨.`,
  "dharshith": `With you it always felt real and rare 💫. You stayed through silence and storms. Even at my worst, you saw me — not my struggle. That’s real friendship 💖.`,
  "ramya": `Sunshine after a storm ☀️. You stayed even when life turned dark, always bringing warmth and hope. You never let distance change anything — you are pure light 🤍🌟.`,
  "sherina": `In your calmness there is healing 💐. You listened without judgment and stayed when I couldn’t speak. You make people feel seen and safe — pure grace ✨💗.`,
  "rathina": `You feel like home ✨. You didn’t rush me to heal — you just stayed. Quiet love, gentle strength, and the softest heart 💖🕊️.`,
  "madhuri": `You’re the calm that makes chaos gentle 💫. Even in silence, you checked in. Soft people like you make the world feel safe 🤍😌.`,
  "shivani": `You understood even when I didn’t speak 💞. Through breakdowns and silence, you never let go. Loud kindness in silent love — rare and priceless 🤍✨.`,
  "ragavi": `You bring colour and laughter 🌈. Even in my hard days, you stayed. Un vibe life ah feel agudhu da 💥. Sunshine mixed with strength ✨.`,
  "nikitha": `You taught me what love looks like 🙈. Patient, kind, and constant — especially in my lows. Your empathy shines brightest in pain. My light through darkness 💗✨.`,
  "dharshan": `More than a senior — a guide and comfort ✨. You showed up with maturity and fun when life was confusing. Made me feel seen and valued. Vera level senior da 🙇‍♀️🫶.`
};

// ---------------- DOM references ----------------
const nameInput = document.getElementById('nameInput');
const startBtn = document.getElementById('startBtn');
const heartStage = document.getElementById('heartStage');
const heartEmoji = document.getElementById('heartEmoji');
const heartBar = document.getElementById('heartBar');
const heartPercent = document.getElementById('heartPercent');
const modal = document.getElementById('modal');
const letterInner = document.getElementById('letterInner');
const loveLine = document.getElementById('loveLine');
const canvas = document.getElementById('scratchCanvas');

// ---------------- state ----------------
let currentKey = null;
let progressTimer = null;
let ctx = null;
let isDrawing = false;
let lastPoint = null;
let revealed = false;

// ---------------- utilities ----------------
function norm(s){ return (s||'').trim().toLowerCase(); }
function focusInput(){ setTimeout(()=>nameInput.focus(), 150); }

// ---------------- Heart progress (0 → 100) ----------------
function startHeartProgress(onComplete){
  heartStage.classList.add('show');
  heartBar.style.width = '0%';
  heartPercent.textContent = '0%';
  heartEmoji.classList.remove('pop');
  let pct = 0;
  // small random increments for cute effect
  progressTimer = setInterval(()=>{
    pct += Math.floor(Math.random()*4) + 1;
    if(pct > 100) pct = 100;
    heartBar.style.width = pct + '%';
    heartPercent.textContent = pct + '%';
    // brief pop animation
    heartEmoji.classList.add('pop');
    setTimeout(()=>heartEmoji.classList.remove('pop'), 160);
    if(pct >= 100){
      clearInterval(progressTimer);
      heartEmoji.classList.add('pop');
      setTimeout(()=>{
        heartStage.classList.remove('show');
        if(typeof onComplete === 'function') onComplete();
      }, 450);
    }
  }, 120);
}

// ---------------- Scratch card implementation ----------------
function initScratch(){
  revealed = false;
  // size canvas to display size * devicePixelRatio for clarity
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // draw overlay (gradient) and hint text
  const w = rect.width, h = rect.height;
  const grad = ctx.createLinearGradient(0,0,w,h);
  grad.addColorStop(0, '#ffdedd');
  grad.addColorStop(1, '#fbd7ef');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  ctx.fillStyle = 'rgba(80,60,70,0.95)';
  ctx.font = 'bold 18px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Scratch to reveal 💖', w/2, h/2 - 8);
  ctx.font = '12px Poppins, sans-serif';
  ctx.fillText('Scratch until the message appears', w/2, h/2 + 16);

  // set erase mode
  ctx.globalCompositeOperation = 'destination-out';

  // pointer events
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
}

function clearScratchEvents(){
  canvas.removeEventListener('pointerdown', onPointerDown);
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('pointerup', onPointerUp);
}

function onPointerDown(e){
  isDrawing = true;
  lastPoint = getPoint(e);
  drawDot(lastPoint.x, lastPoint.y);
}

function onPointerMove(e){
  if(!isDrawing) return;
  const p = getPoint(e);
  drawLine(lastPoint.x, lastPoint.y, p.x, p.y);
  lastPoint = p;
  checkReveal();
}

function onPointerUp(){
  isDrawing = false;
  checkReveal();
}

function getPoint(e){
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left), y: (e.clientY - r.top) };
}

function drawDot(x,y){
  const radius = Math.max(18, Math.round((canvas.width / (window.devicePixelRatio||1)) * 0.04));
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawLine(x1,y1,x2,y2){
  const dx = x2 - x1, dy = y2 - y1;
  const dist = Math.hypot(dx,dy);
  const step = Math.max(4, dist / 4);
  for(let i=0;i<dist;i+=step){
    const t = i / dist;
    const xi = x1 + dx * t;
    const yi = y1 + dy * t;
    drawDot(xi, yi);
  }
}

function checkReveal(){
  // sample alpha pixels to detect cleared area
  const rect = canvas.getBoundingClientRect();
  const w = Math.floor(rect.width);
  const h = Math.floor(rect.height);
  // get image data at display resolution (ctx scaled)
  try{
    const img = ctx.getImageData(0,0,w,h);
    let cleared = 0;
    const total = img.data.length / 4;
    for(let i = 3; i < img.data.length; i += 4){
      if(img.data[i] === 0) cleared++;
    }
    const pct = (cleared / total) * 100;
    if(pct >= 40 && !revealed){
      revealed = true;
      finishReveal();
    }
  }catch(err){
    // in case of cross-origin or other errors - fallback to manual reveal
    // do nothing; user can still close and try again
  }
}

function finishReveal(){
  // fully clear overlay
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0,0,rect.width,rect.height);
  loveLine.style.display = 'block';
  // after a short pause, auto-reset to allow another name
  setTimeout(() => {
    closeModalAndReset();
  }, 3800);
}

// ---------------- Flow control ----------------
function openModalWithKey(key){
  currentKey = key;
  letterInner.textContent = messages[key] || '';
  loveLine.style.display = 'none';
  modal.classList.add('show');
  // allow layout then init canvas
  setTimeout(() => {
    initScratch();
  }, 120);
}

function closeModalAndReset(){
  // close modal & cleanup
  modal.classList.remove('show');
  clearInterval(progressTimerSafe());
  clearScratchEvents();
  // reset heart UI
  heartBar.style.width = '0%';
  heartPercent.textContent = '0%';
  heartEmoji.classList.remove('pop');
  // reset fields & focus
  nameInput.value = '';
  currentKey = null;
  revealed = false;
  focusInput();
}

// helper wrapper for clearing any progress timer reference if exists
function progressTimerSafe(){
  try{ clearInterval(progressTimer); }catch(e){}
  return null;
}

// ---------------- Start handler ----------------
function startFlow(){
  const key = norm(nameInput.value);
  if(!key){
    alert('Please type a name ❤️');
    nameInput.focus();
    return;
  }
  if(!messages[key]){
    alert('Name not found — check spelling 🐾');
    nameInput.focus();
    return;
  }
  // begin heart progress then open modal
  startHeartProgress(() => openModalWithKey(key));
}

// ---------------- Event listeners ----------------
startBtn.addEventListener('click', startFlow);
nameInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') startFlow();
});

// focus input on load
focusInput();

// ---------------- Accessibility: allow Esc to close modal ----------------
window.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){
    if(modal.classList.contains('show')){
      closeModalAndReset();
    }
  }
});
