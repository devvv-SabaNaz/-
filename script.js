const intro = document.getElementById('intro');
const proposal = document.getElementById('proposal');
const letter = document.getElementById('letter');
const enterBtn = document.getElementById('enterBtn');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hint = document.getElementById('hint');
const againBtn = document.getElementById('againBtn');
let noClicks = 0;
let yesScale = 1;

enterBtn.addEventListener('click', () => {
  intro.classList.add('hidden');
  proposal.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
});

noBtn.addEventListener('click', () => {
  noClicks++;
  yesScale = Math.min(1 + noClicks * 0.32, 2.05);
  yesBtn.style.transform = `scale(${yesScale})`;
  if (noClicks === 1) {
    hint.textContent = 'Are you sure? Saba is asking with all her heart… 🥺';
    noBtn.textContent = 'Still no?';
  } else if (noClicks === 2) {
    hint.textContent = 'Okay, I made the YES a little easier to find. Hehe! 💗';
    noBtn.textContent = 'Think again';
    noBtn.style.opacity = '.55';
    noBtn.style.transform = 'scale(.86)';
  } else {
    hint.textContent = 'Amjad, I am proposing with all my heart… I will be waiting for your YES. 🥺💗';
    noBtn.style.transform = `translateX(${noClicks % 2 ? 12 : -12}px) scale(.78)`;
    yesScale = Math.min(1.25 + noClicks * .22, 2.25);
    yesBtn.style.transform = `scale(${yesScale})`;
  }
});

yesBtn.addEventListener('click', () => {
  proposal.classList.add('hidden');
  letter.classList.remove('hidden');
  makeCelebration();
  window.scrollTo({top:0, behavior:'smooth'});
});

function makeCelebration() {
  const area = document.getElementById('celebration');
  area.innerHTML = '';
  const pieces = ['♥','♡','✦','✧','🌸','💗'];
  for (let i = 0; i < 48; i++) {
    const bit = document.createElement('span');
    bit.className = 'confetti';
    bit.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.animationDelay = `${Math.random() * 1.8}s`;
    bit.style.fontSize = `${12 + Math.random() * 18}px`;
    area.appendChild(bit);
  }
}

againBtn.addEventListener('click', () => {
  letter.classList.add('hidden');
  intro.classList.remove('hidden');
  noClicks = 0;
  yesScale = 1;
  yesBtn.style.transform = 'scale(1)';
  noBtn.textContent = 'No';
  noBtn.style.opacity = '1';
  noBtn.style.transform = 'none';
  hint.textContent = 'Psst… choose honestly. (But my heart is hoping!)';
  window.scrollTo({top:0, behavior:'smooth'});
});
