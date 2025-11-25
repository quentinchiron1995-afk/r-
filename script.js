// Pages
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

// Elements
const btnActivateSound = document.getElementById('btn-activate-sound');
const btnToggleSound = document.getElementById('btn-toggle-sound');
const btnPlay = document.getElementById('btn-play');
const btnRules = document.getElementById('btn-rules');
const btnEndGame = document.getElementById('btn-end-game');
const diffs = document.querySelectorAll('.diff');
const btnBacks = document.querySelectorAll('.btn-back');
const chronoEl = document.getElementById('chrono');

// Audio
const music = document.getElementById('music');
const soundEnd = document.getElementById('sound-end');
let musicMuted = false;
let userInteracted = false; // Permet play() sur mobile

// Chrono
let timerInterval = null;
let timeLeft = 0;

// Show page et changer volume
function showPage(page){
    Object.values(pages).forEach(p=>p.classList.remove('active'));
    page.classList.add('active');

    // Mettre le volume
    if(!musicMuted && userInteracted){
        music.volume = (page===pages.home)?1:0.003;
    }
}

// Toggle son
btnToggleSound.addEventListener('click', ()=>{
    musicMuted = !musicMuted;
    music.muted = musicMuted;
    btnToggleSound.textContent = musicMuted ? '🔇':'🔊';
});

// Timer
function startTimer(sec){
    clearInterval(timerInterval);
    timeLeft = sec;
    updateChrono();
    btnEndGame.style.display='none';

    timerInterval = setInterval(()=>{
        timeLeft--;
        updateChrono();
        if(timeLeft<=0){
            clearInterval(timerInterval);
            chronoEl.textContent='00:00';
            playEndSound();
            btnEndGame.style.display='block';
        }
    },1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft/60);
    const s = timeLeft%60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

// Son coups
function playEndSound(){
    if(userInteracted){
        soundEnd.currentTime=0;
        soundEnd.play().catch(()=>{});
    }
}

// Événements
btnActivateSound.addEventListener('click', ()=>{
    userInteracted = true; // autorise play sur mobile
    music.play().catch(()=>{});
    showPage(pages.home);
});

btnPlay.addEventListener('click', ()=>{ showPage(pages.menu); });
btnRules.addEventListener('click', ()=>{ showPage(pages.rules); });

btnBacks.forEach(b=>b.addEventListener('click', ()=>{
    clearInterval(timerInterval);
    btnEndGame.style.display='none';
    showPage(pages.home);
}));

diffs.forEach(d=>{
    d.addEventListener('click', ()=>{
        startTimer(parseInt(d.dataset.sec));
        showPage(pages.game);
    });
});

btnEndGame.addEventListener('click', ()=>showPage(pages.menu));
