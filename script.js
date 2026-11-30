const SECRET = '612195';

const POETIC_MESSAGE =
    'يا شيماء، وجودك في حياتي هو الضوء الذي يهوّن كل صعب، وضحكتك هي أجمل ما أتمناه كل يوم. سأبقى دائماً بجانبك، أحبك اليوم وغداً وكل العمر 💖';

const WHISPERS = [
    'أنتِ أجمل صدفة وأغلى نعمة في حياتي ✨',
    'كل تفاصيلك الصغيرة تسعد قلبي دون أن تشعري 🌸',
    'في كل دعوة أرفعها للسماء، اسمكِ دائماً في أولها 🤲💖',
    'المسافات لا تغير شيئاً ما دمتِ تسكنين قلبي 🦋',
    'وجودك يجعل أبسط أيامي مليئة بالأمل والفرح 🌹',
    'أعدك أن أبقى سندك وفرحتك مهما مرت الأيام 🌟'
];

const gate = document.getElementById('gate');
const inputWrap = document.getElementById('inputWrap');
const overlay = document.getElementById('overlay');
const input = document.getElementById('codeInput');
const togglePassBtn = document.getElementById('togglePass');
const unlockBtn = document.getElementById('unlockBtn');
const closeBtn = document.getElementById('closeBtn');
const muteBtn = document.getElementById('muteBtn');
const equalizer = document.getElementById('equalizer');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const audioControlWrap = document.getElementById('audioControlWrap');
const errorEl = document.getElementById('error');
const hintEl = document.getElementById('hint');
const song = document.getElementById('song');
const heartsRain = document.getElementById('heartsRain');
const rosesField = document.getElementById('rosesField');
const particlesContainer = document.getElementById('particles');
const scatterContainer = document.getElementById('scatterSparkleContainer');
const typewriterEl = document.getElementById('typewriterText');
const whisperTextEl = document.getElementById('whisperText');
const whisperBtn = document.getElementById('whisperBtn');

const isSmallScreen = () => window.matchMedia('(max-width: 767px)').matches;
const isCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches;
const isAppleMobile = () =>
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let rainTimer = null;
let scatterTimer = null;
let resizeTimeout = null;
let typeTimer = null;
let wrongAttempts = 0;
let whisperIndex = 0;
let lastSavedVolume = 0.85;

/* --- معالج الصوت المخصص لدعم الآيفون والآيباد والكمبيوتر --- */
let audioCtx = null;
let gainNode = null;
let sourceNode = null;

function initAppleAudioGain() {
    if (!song || !isAppleMobile() || gainNode) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        audioCtx = new AudioCtx();
        sourceNode = audioCtx.createMediaElementSource(song);
        gainNode = audioCtx.createGain();
        gainNode.gain.value = song.muted ? 0 : lastSavedVolume;
        sourceNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);
    } catch (_) {
        gainNode = null;
    }
}

function applyVolume(rawVal) {
    const val = Math.max(0, Math.min(1, Number.isFinite(rawVal) ? rawVal : 0.85));
    const percent = Math.round(val * 100);

    if (val > 0) {
        lastSavedVolume = val;
    }

    if (volumeSlider) {
        volumeSlider.value = String(val);
        volumeSlider.style.setProperty('--vol-percent', `${percent}%`);
    }

    if (volumeValue) {
        volumeValue.textContent = `${percent}%`;
    }

    if (song) {
        try {
            song.volume = val;
        } catch (_) {
            // في بعض متصفحات iOS تكون الخاصية للقراءة فقط
        }

        if (isAppleMobile()) {
            initAppleAudioGain();
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => { });
            }
            if (gainNode && audioCtx) {
                gainNode.gain.setTargetAtTime(val, audioCtx.currentTime, 0.015);
            }
        }

        if (val === 0) {
            song.muted = true;
            if (muteBtn) muteBtn.textContent = '🔇';
        } else {
            song.muted = false;
            if (muteBtn) muteBtn.textContent = '🔊';
        }
    }

    updateEqualizer();
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

/* --- الورود الطائرة في الخلفية --- */
function initFloatingRoses() {
    if (!rosesField) return;
    rosesField.innerHTML = '';

    const mobile = isSmallScreen();
    const count = mobile ? 10 : 16;

    for (let i = 0; i < count; i++) {
        const rose = document.createElement('div');
        rose.className = 'real-rose rose-float';

        const size = mobile
            ? randomBetween(62, 92).toFixed(0)
            : randomBetween(82, 128).toFixed(0);
        const dur = randomBetween(9, 15.5).toFixed(2);
        const delay = (-randomBetween(0, 14)).toFixed(2);
        const sway = randomBetween(-65, 65).toFixed(1);
        const rotStart = randomBetween(-35, 35).toFixed(0);
        const scale = randomBetween(0.95, 1.25).toFixed(2);
        const maxOp = randomBetween(0.86, 0.98).toFixed(2);

        rose.style.left = `${randomBetween(2, 90).toFixed(1)}%`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--dur', `${dur}s`);
        rose.style.setProperty('--delay', `${delay}s`);
        rose.style.setProperty('--sway', `${sway}px`);
        rose.style.setProperty('--rotStart', `${rotStart}deg`);
        rose.style.setProperty('--scale', scale);
        rose.style.setProperty('--maxOp', maxOp);

        rosesField.appendChild(rose);
    }
}

initFloatingRoses();

/* --- تأثير الميل ثلاثي الأبعاد للبطاقة على الكمبيوتر والآيباد بلوحة مفاتيح --- */
if (gate && !isCoarsePointer()) {
    gate.addEventListener('mousemove', (e) => {
        const rect = gate.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gate.style.transform = `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
    });

    gate.addEventListener('mouseleave', () => {
        gate.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}

/* --- انفجار الورود عند الفتح --- */
function spawnJoyBurst(originX, originY, count = 22) {
    const mobile = isSmallScreen();
    const actualCount = mobile ? Math.min(count, 14) : count;

    for (let i = 0; i < actualCount; i++) {
        const rose = document.createElement('div');
        rose.className = 'real-rose rose-burst';

        const angle = (Math.PI * 2 * i) / actualCount + randomBetween(-0.25, 0.25);
        const dist = randomBetween(85, mobile ? 150 : 210);
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 25;
        const rot = randomBetween(-220, 220).toFixed(0);
        const dur = randomBetween(0.95, 1.45).toFixed(2);
        const size = mobile
            ? randomBetween(56, 82).toFixed(0)
            : randomBetween(72, 108).toFixed(0);
        const endScale = randomBetween(1.05, 1.45).toFixed(2);

        rose.style.left = `${(originX - Number(size) / 2).toFixed(1)}px`;
        rose.style.top = `${(originY - Number(size) / 2).toFixed(1)}px`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--tx', `${tx.toFixed(1)}px`);
        rose.style.setProperty('--ty', `${ty.toFixed(1)}px`);
        rose.style.setProperty('--rot', `${rot}deg`);
        rose.style.setProperty('--dur', `${dur}s`);
        rose.style.setProperty('--endScale', endScale);

        document.body.appendChild(rose);
        setTimeout(() => rose.remove(), parseFloat(dur) * 1000 + 100);
    }
}

/* --- تطاير قلوب صغيرة عند النقر أو اللمس --- */
function spawnClickHearts(x, y, count = 6) {
    const symbols = ['💖', '✨', '🌸', '💕'];
    for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'click-heart';
        el.textContent = symbols[i % symbols.length];
        el.style.left = `${x - 9}px`;
        el.style.top = `${y - 9}px`;
        el.style.setProperty('--cx', `${randomBetween(-65, 65).toFixed(1)}px`);
        el.style.setProperty('--cy', `${randomBetween(-85, -20).toFixed(1)}px`);
        el.style.setProperty('--crot', `${randomBetween(-45, 45).toFixed(0)}deg`);
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 980);
    }
}

/* --- تأثير الآلة الكاتبة للرسالة --- */
function startTypewriter() {
    if (!typewriterEl) return;
    clearInterval(typeTimer);
    typewriterEl.textContent = '';
    let i = 0;
    typeTimer = setInterval(() => {
        if (i < POETIC_MESSAGE.length) {
            typewriterEl.textContent += POETIC_MESSAGE.charAt(i);
            i++;
        } else {
            clearInterval(typeTimer);
        }
    }, 38);
}

/* --- تحديث مؤشر نبض الموسيقى --- */
function updateEqualizer() {
    if (!equalizer || !song) return;
    const currentVol = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;
    const isPlaying = !song.paused && !song.muted && currentVol > 0;
    equalizer.classList.toggle('playing', isPlaying);
}

/* --- التحقق من كلمة السر --- */
function tryUnlock() {
    if (!input || !errorEl || !gate || !overlay) return;

    if (input.value.trim() === SECRET) {
        errorEl.textContent = '';
        wrongAttempts = 0;
        if (hintEl) hintEl.hidden = true;

        if (unlockBtn) {
            const rect = unlockBtn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 || window.innerWidth / 2;
            const cy = rect.top + rect.height / 2 || window.innerHeight / 2;
            spawnJoyBurst(cx, cy, 22);
        }

        gate.hidden = true;
        overlay.hidden = false;
        startHeartsRain();
        startTypewriter();

        if (song) {
            const initialVol = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;
            applyVolume(initialVol);
            song.currentTime = 0;
            const playPromise = song.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise.then(updateEqualizer).catch(() => updateEqualizer());
            }
        }
    } else {
        wrongAttempts++;
        errorEl.textContent = 'كلمة السر غير صحيحة 🌸 حاولي مرة أخرى بحب';
        if (wrongAttempts >= 2 && hintEl) {
            hintEl.hidden = false;
        }

        const targetShake = inputWrap || errorEl;
        targetShake.classList.remove('shake');
        void targetShake.offsetWidth;
        targetShake.classList.add('shake');

        input.value = '';
        input.focus();
    }
}

/* --- زر الهمسات المتجددة --- */
if (whisperBtn && whisperTextEl) {
    whisperBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whisperTextEl.classList.add('fade-out');
        spawnClickHearts(e.clientX, e.clientY, 7);

        setTimeout(() => {
            whisperIndex = (whisperIndex + 1) % WHISPERS.length;
            whisperTextEl.textContent = WHISPERS[whisperIndex];
            whisperTextEl.classList.remove('fade-out');
        }, 220);
    });
}

/* --- النقر في أي مكان داخل شاشة الرسالة لتطاير القلوب --- */
if (overlay) {
    overlay.addEventListener('click', (e) => {
        if (e.target.closest('button, a, input, .audio-control-wrap')) return;
        spawnClickHearts(e.clientX, e.clientY, 5);
    });
}

if (togglePassBtn && input) {
    togglePassBtn.addEventListener('click', () => {
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        togglePassBtn.textContent = isPass ? '🙈' : '👁️';
    });
}

if (unlockBtn) {
    unlockBtn.addEventListener('click', tryUnlock);
}

if (input) {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') tryUnlock();
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        if (overlay) overlay.hidden = true;
        if (gate) gate.hidden = false;
        if (input) {
            input.value = '';
            input.type = 'password';
        }
        if (togglePassBtn) togglePassBtn.textContent = '👁️';
        if (song) {
            song.pause();
            updateEqualizer();
        }
        clearInterval(typeTimer);
        stopHeartsRain();
    });
}

/* --- منع تداخل لمس شريط الصوت مع التمرير أو القلوب على الهاتف والآيباد --- */
if (audioControlWrap) {
    ['pointerdown', 'touchstart', 'touchmove'].forEach((evt) => {
        audioControlWrap.addEventListener(evt, (e) => {
            e.stopPropagation();
        }, { passive: true });
    });
}

if (muteBtn && song) {
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const currentVal = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;

        if (song.muted || currentVal === 0) {
            const restoreVol = lastSavedVolume > 0 ? lastSavedVolume : 0.75;
            applyVolume(restoreVol);
        } else {
            song.muted = true;
            muteBtn.textContent = '🔇';
            if (volumeSlider) {
                volumeSlider.value = '0';
                volumeSlider.style.setProperty('--vol-percent', '0%');
            }
            if (volumeValue) {
                volumeValue.textContent = '0%';
            }
            if (gainNode && audioCtx) {
                gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.015);
            }
            updateEqualizer();
        }
    });
}

if (volumeSlider && song) {
    const handleSliderChange = (e) => {
        e.stopPropagation();
        applyVolume(parseFloat(e.target.value));
    };

    volumeSlider.addEventListener('input', handleSliderChange);
    volumeSlider.addEventListener('change', handleSliderChange);
}

/* --- شرر لامع حول اسم شيماء --- */
if (scatterContainer) {
    scatterTimer = setInterval(() => {
        if (!gate || gate.hidden) return;

        const spark = document.createElement('div');
        spark.className = 'scatter-sparkle';

        const rx = randomBetween(-75, 75).toFixed(1);
        const ry = randomBetween(-28, 28).toFixed(1);

        spark.style.left = `calc(50% + ${rx}px)`;
        spark.style.top = `calc(50% + ${ry}px)`;

        const size = randomBetween(7, 19).toFixed(0);
        spark.style.width = `${size}px`;
        spark.style.height = `${size}px`;

        const startX = randomBetween(-11, 11).toFixed(0);
        const startY = randomBetween(-11, 11).toFixed(0);
        const endX = (parseFloat(startX) + randomBetween(-28, 28)).toFixed(0);
        const endY = (parseFloat(startY) + randomBetween(-28, 28) - 18).toFixed(0);

        spark.style.setProperty('--sx1', `${startX}px`);
        spark.style.setProperty('--sy1', `${startY}px`);
        spark.style.setProperty('--sx2', `${endX}px`);
        spark.style.setProperty('--sy2', `${endY}px`);

        const duration = randomBetween(0.75, 1.5).toFixed(2);
        spark.style.animationDuration = `${duration}s`;

        scatterContainer.appendChild(spark);
        setTimeout(() => spark.remove(), parseFloat(duration) * 1000 + 60);
    }, isSmallScreen() ? 150 : 95);
}

/* --- شرر يتبع مؤشر الماوس أو لمس الشاشة على الهاتف والآيباد --- */
let lastMoveTime = 0;
window.addEventListener('pointermove', (e) => {
    if (e.target && e.target.closest && e.target.closest('.audio-control-wrap')) return;
    const now = performance.now();
    const minInterval = e.pointerType === 'touch' ? 95 : 55;
    if (now - lastMoveTime < minInterval) return;
    lastMoveTime = now;
    createSparkleParticle(e.clientX, e.clientY);
}, { passive: true });

function createSparkleParticle(x, y) {
    const spark = document.createElement('div');
    spark.className = 'mouse-sparkle';

    const size = randomBetween(8, 22).toFixed(0);
    const moveX = randomBetween(-23, 23).toFixed(0);
    const moveY = (randomBetween(-23, 23) - 16).toFixed(0);
    const duration = randomBetween(0.45, 1.05).toFixed(2);

    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.left = `${(x - Number(size) / 2).toFixed(1)}px`;
    spark.style.top = `${(y - Number(size) / 2).toFixed(1)}px`;
    spark.style.setProperty('--mx', `${moveX}px`);
    spark.style.setProperty('--my', `${moveY}px`);
    spark.style.animationDuration = `${duration}s`;

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), parseFloat(duration) * 1000 + 60);
}

/* --- تساقط الورد فوق الرسالة --- */
function startHeartsRain() {
    stopHeartsRain();
    if (!heartsRain) return;

    const mobile = isSmallScreen();
    const intervalMs = mobile ? 520 : 360;

    rainTimer = setInterval(() => {
        if (!heartsRain || (overlay && overlay.hidden)) return;

        const rose = document.createElement('div');
        rose.className = 'real-rose rose-fall';

        const size = mobile
            ? randomBetween(64, 96).toFixed(0)
            : randomBetween(86, 132).toFixed(0);
        const dur = randomBetween(5.2, 8.5).toFixed(2);
        const sway = randomBetween(-55, 55).toFixed(1);

        rose.style.left = `${randomBetween(1, 89).toFixed(1)}%`;
        rose.style.setProperty('--rose-size', `${size}px`);
        rose.style.setProperty('--sway', `${sway}px`);
        rose.style.animationDuration = `${dur}s`;

        heartsRain.appendChild(rose);
        setTimeout(() => rose.remove(), parseFloat(dur) * 1000 + 120);
    }, intervalMs);
}

function stopHeartsRain() {
    if (rainTimer) clearInterval(rainTimer);
    rainTimer = null;
    if (heartsRain) heartsRain.innerHTML = '';
}

/* --- جزيئات الخلفية --- */
if (particlesContainer) {
    const SPARKLES = ['✨', '💖', '🦋'];
    const totalParticles = isSmallScreen() ? 8 : 14;

    for (let i = 0; i < totalParticles; i++) {
        const span = document.createElement('span');
        span.className = 'particle';
        span.textContent = SPARKLES[i % SPARKLES.length];
        span.style.left = `${randomBetween(3, 97).toFixed(1)}%`;
        span.style.fontSize = `${randomBetween(14, 24).toFixed(0)}px`;
        span.style.animationDuration = `${randomBetween(10, 18).toFixed(1)}s`;
        span.style.animationDelay = `${(-randomBetween(0, 12)).toFixed(1)}s`;
        particlesContainer.appendChild(span);
    }
}

window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        initFloatingRoses();
    }, 200);
});