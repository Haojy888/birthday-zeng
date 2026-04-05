// 蛋糕颜色控制
const cakeParts = ['cakeBottomLayer', 'cakeMiddleLayer', 'cakeTopLayer', 'candle', 'cakePlate'];
let selectedPart = 'cakeBottomLayer';

document.querySelectorAll('#cakeSvg g').forEach(part => {
  part.addEventListener('click', () => {
    selectedPart = part.id;
  });
});

const colorPicker = document.getElementById('colorPicker');
const hexInput = document.getElementById('hexInput');

colorPicker.addEventListener('input', () => {
  hexInput.value = colorPicker.value;
});

hexInput.addEventListener('input', () => {
  colorPicker.value = hexInput.value;
});

document.getElementById('applyColor').addEventListener('click', () => {
  document.getElementById(selectedPart).querySelector('rect, circle').style.fill = colorPicker.value;
});

document.getElementById('resetColor').addEventListener('click', () => {
  location.reload();
});

// 蜡烛控制
const flame = document.getElementById('flame');
document.getElementById('blowCandle').addEventListener('click', () => {
  flame.style.display = 'none';
  createConfetti();
});

document.getElementById('lightCandle').addEventListener('click', () => {
  flame.style.display = 'block';
});

// 音乐播放
let audioContext;
document.getElementById('playMusic').addEventListener('click', playBirthdaySong);
document.getElementById('pauseMusic').addEventListener('click', () => {
  if(audioContext) audioContext.close();
});

function playBirthdaySong() {
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [262,262,294,262,349,330,262,262,294,262,392,349];
  let i=0;
  const playNote = () => {
    if(i>=notes.length) return;
    const osc = audioContext.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = notes[i];
    osc.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime+0.3);
    i++;
    setTimeout(playNote, 400);
  };
  playNote();
}

// 盲盒功能
const boxData = ['🎉好运','💰暴富','✨开心','🎈健康','💖美丽','🚀顺利','🎁惊喜','🌟幸福'];
const boxContainer = document.getElementById('blindBoxContainer');

boxData.forEach((item,idx)=>{
  const box = document.createElement('div');
  box.className = 'blind-box';
  box.textContent = '🎁';
  box.addEventListener('click',()=>{
    if(box.classList.contains('opened')) return;
    box.classList.add('opened');
    box.textContent = item;
    createConfetti(50);
  });
  boxContainer.appendChild(box);
});

// 祝福功能
document.getElementById('sendWish').addEventListener('click', addWish);
document.getElementById('wishInput').addEventListener('keypress',(e)=>{
  if(e.key==='Enter') addWish();
});

function addWish(){
  const text = document.getElementById('wishInput').value.trim();
  if(!text) return;
  const bubble = document.createElement('div');
  bubble.className = 'wish-bubble';
  bubble.textContent = text;
  document.getElementById('wishContainer').appendChild(bubble);
  document.getElementById('wishInput').value = '';
  createConfetti(30);
}

// 彩屑效果
function createConfetti(count=100){
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const confettis = [];
  for(let i=0;i<count;i++){
    confettis.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height-canvas.height,
      r: Math.random()*6+4,
      c: ['#ff69b4','#ffd700','#4CAF50','#2196F3','#9c27b0'][Math.floor(Math.random()*5)],
      s: Math.random()*2+1
    });
  }
  
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettis.forEach(c=>{
      ctx.beginPath();
      ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
      ctx.fillStyle=c.c;
      ctx.fill();
      c.y+=c.s;
      if(c.y>canvas.height) c.y=-10;
    });
    requestAnimationFrame(draw);
  }
  draw();
}