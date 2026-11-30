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

/* ================= بيانات 40 لغة عالمية للقلب ================= */
const LOVE_LANGUAGES = [
    { text: "أحبك", lang: "العربية" },
    { text: "I Love You", lang: "الإنجليزية" },
    { text: "Je t'aime", lang: "الفرنسية" },
    { text: "Te amo", lang: "الإسبانية" },
    { text: "Ti amo", lang: "الإيطالية" },
    { text: "Ich liebe dich", lang: "الألمانية" },
    { text: "Seni seviyorum", lang: "التركية" },
    { text: "愛してる", lang: "اليابانية" },
    { text: "사랑해", lang: "الكورية" },
    { text: "我爱你", lang: "الصينية" },
    { text: "Я люблю тебя", lang: "الروسية" },
    { text: "Eu te amo", lang: "البرتغالية" },
    { text: "मैं तुमसे प्यार करता हूँ", lang: "الهندية" },
    { text: "Σ' αγαπώ", lang: "اليونانية" },
    { text: "Ik hou van jou", lang: "الهولندية" },
    { text: "Jag älskar dig", lang: "السويدية" },
    { text: "Jeg elsker deg", lang: "النرويجية" },
    { text: "Jeg elsker dig", lang: "الدنماركية" },
    { text: "Minä rakastan sinua", lang: "الفنلندية" },
    { text: "Kocham cię", lang: "البولندية" },
    { text: "Miluji tě", lang: "التشيكية" },
    { text: "Szeretlek", lang: "المجرية" },
    { text: "Te iubesc", lang: "الرومانية" },
    { text: "Я тебе кохаю", lang: "الأوكرانية" },
    { text: "دوستت دارم", lang: "الفارسية" },
    { text: "میں تم سے پیار کرتا ہوں", lang: "الأردية" },
    { text: "Aku cinta kamu", lang: "الإندونيسية" },
    { text: "Saya cinta padamu", lang: "الملايوية" },
    { text: "ฉันรักคุณ", lang: "التايلاندية" },
    { text: "Anh yêu em", lang: "الفيتنامية" },
    { text: "Mahal kita", lang: "الفلبينية" },
    { text: "Nakupenda", lang: "السواحيلية" },
    { text: "Tá grá agam duit", lang: "الأيرلندية" },
    { text: "T'estimo", lang: "الكتالونية" },
    { text: "Volim te", lang: "الكرواتية" },
    { text: "Волим те", lang: "الصربية" },
    { text: "Обичам те", lang: "البلغارية" },
    { text: "Ég elska þig", lang: "الأيسلندية" },
    { text: "Aloha wau iā ʻoe", lang: "الهاوائية" },
    { text: "მიყვარხარ", lang: "الجورجية" }
];

/* ================= إعدادات المسارات الثلاثة للقلب ================= */
const HEART_LAYERS = [
    { count: 18, scale: 1.0, speedFactor: 1.0, direction: 1 },
    { count: 13, scale: 0.74, speedFactor: 0.85, direction: -1 },
    { count: 9, scale: 0.50, speedFactor: 0.72, direction: 1 }
];

/* ألوان قوس قزح الناعمة */
const RAINBOW_PALETTE = [
    "#ff8fab",
    "#ffb3c6",
    "#ffd6a5",
    "#fdffb6",
    "#caffbf",
    "#9bf6ff",
    "#a0c4ff",
    "#bdb2ff",
    "#ffc6ff"
];

/* ================= عناصر الصفحة ================= */
const gate = document.getElementById('gate');
const inputWrap = document.getElementById('inputWrap');
const overlay = document.getElementById('overlay');
const flightAssembly = document.getElementById('flightAssembly');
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

/* --- عناصر قلب اللغات المدمج والإعدادات --- */
const openHeartBtn = document.getElementById('openHeartBtn');
const backToLetterBtn = document.getElementById('backToLetterBtn');
const heartView = document.getElementById('heartView');
const heartStageCard = document.getElementById('heartStageCard');
const wordsLayer = document.getElementById('wordsLayer');
const heartGuides = document.getElementById('heartGuides');
const centerCard = document.getElementById('centerCard');
const centerPhrase = document.getElementById('centerPhrase');
const centerLang = document.getElementById('centerLang');
const sparkleCanvas = document.getElementById('sparkleCanvas');
const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;

const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const togglePlayBtn = document.getElementById('togglePlayBtn');
const speedRange = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');
const toggleRosesRain = document.getElementById('toggleRosesRain');
const resetSettingsBtn = document.getElementById('resetSettingsBtn');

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
let rosesRainEnabled = true;

/* ================= حالة قلب اللغات ================= */
const heartState = {
    isPlaying: true,
    speed: 1.0,
    slowFactor: 1.0,
    targetSlowFactor: 1.0,
    orientation: 'horizontal', // horizontal | tangent
    theme: 'theme-red',
    font: 'font-ruqaa',
    baseRadius: 11,
    centerYOffset: 0,
    activeIndex: 0
};

let heartAnimId = null;
let lastHeartTime = performance.now();

/* ================= جدول طول القوس لمعادلة القلب ================= */
const HEART_SAMPLES = 1200;
const heartLookup = [];

function rawHeartPoint(t) {
    const sinT = Math.sin(t);
    const x = 16 * sinT * sinT * sinT;
    const y = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
    );
    return { x, y };
}

function buildHeartLookup() {
    heartLookup.length = 0;
    let totalLength = 0;
    let prev = rawHeartPoint(0);
    heartLookup.push({ x: prev.x, y: prev.y, len: 0 });

    for (let i = 1; i <= HEART_SAMPLES; i++) {
        const t = (i / HEART_SAMPLES) * Math.PI * 2;
        const curr = rawHeartPoint(t);
        const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
        totalLength += dist;
        heartLookup.push({ x: curr.x, y: curr.y, len: totalLength });
        prev = curr;
    }

    for (const pt of heartLookup) {
        pt.u = pt.len / totalLength;
    }
}

function getHeartPointAt(u) {
    const normalized = ((u % 1) + 1) % 1;
    let low = 0;
    let high = heartLookup.length - 1;

    while (low < high) {
        const mid = (low + high) >> 1;
        if (heartLookup[mid].u < normalized) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }

    const curr = heartLookup[low];
    const prev = heartLookup[Math.max(0, low - 1)];
    const span = curr.u - prev.u || 1;
    const ratio = (normalized - prev.u) / span;

    const x = prev.x + (curr.x - prev.x) * ratio;
    const y = prev.y + (curr.y - prev.y) * ratio;

    const next = heartLookup[(low + 3) % heartLookup.length];
    const back = heartLookup[(low - 3 + heartLookup.length) % heartLookup.length];
    let angle = Math.atan2(next.y - back.y, next.x - back.x);

    if (angle > Math.PI / 2) angle -= Math.PI;
    if (angle < -Math.PI / 2) angle += Math.PI;

    return { x, y, angle };
}

/* ================= إنشاء الكلمات وتوزيعها على مسارات القلب ================= */
const wordItems = [];
const ambientStars = [];
const burstParticles = [];

function createHeartWords() {
    if (!wordsLayer) return;
    wordsLayer.innerHTML = '';
    wordItems.length = 0;

    let cursor = 0;

    HEART_LAYERS.forEach((layer, layerIndex) => {
        for (let i = 0; i < layer.count && cursor < LOVE_LANGUAGES.length; i++) {
            const entry = LOVE_LANGUAGES[cursor];
            const el = document.createElement('span');
            el.className = 'love-word';
            el.dataset.layer = String(layerIndex);
            el.textContent = entry.text;
            el.title = `${entry.text} — ${entry.lang}`;

            const item = {
                index: cursor,
                el,
                entry,
                layerIndex,
                scale: layer.scale,
                speedFactor: layer.speedFactor,
                direction: layer.direction,
                progress: i / layer.count
            };

            const activateWord = (e) => {
                e.stopPropagation();
                selectHeartWord(item);
                if (heartStageCard) {
                    const cardRect = heartStageCard.getBoundingClientRect();
                    const wordRect = el.getBoundingClientRect();
                    spawnHeartBurst(
                        wordRect.left - cardRect.left + wordRect.width / 2,
                        wordRect.top - cardRect.top + wordRect.height / 2,
                        14
                    );
                }
                if (e.type === 'mouseenter') {
                    heartState.targetSlowFactor = 0.25;
                }
            };

            el.addEventListener('mouseenter', activateWord);
            el.addEventListener('mouseleave', () => {
                heartState.targetSlowFactor = 1.0;
            });
            el.addEventListener('click', activateWord);

            wordsLayer.appendChild(el);
            wordItems.push(item);
            cursor++;
        }
    });

    applyHeartWordColors();
    if (wordItems.length > 0) {
        selectHeartWord(wordItems[0]);
    }
}

function selectHeartWord(item) {
    wordItems.forEach((w) => w.el.classList.remove('is-active'));
    item.el.classList.add('is-active');
    heartState.activeIndex = item.index;

    if (centerPhrase) centerPhrase.textContent = item.entry.text;
    if (centerLang) centerLang.textContent = item.entry.lang;

    if (centerCard) {
        centerCard.classList.remove('pop');
        void centerCard.offsetWidth;
        centerCard.classList.add('pop');
    }
}

function applyHeartWordColors() {
    wordItems.forEach((item, idx) => {
        if (heartState.theme === 'theme-rainbow') {
            item.el.style.setProperty(
                '--word-color',
                RAINBOW_PALETTE[idx % RAINBOW_PALETTE.length]
            );
        } else {
            const shade =
                item.layerIndex === 0
                    ? 'var(--heart-accent-3)'
                    : item.layerIndex === 1
                        ? 'var(--heart-accent-2)'
                        : 'var(--heart-accent-1)';
            item.el.style.setProperty('--word-color', shade);
        }
    });
}

function initHeartAmbientStars(width, height) {
    ambientStars.length = 0;
    const count = 55;
    for (let i = 0; i < count; i++) {
        ambientStars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.7 + 0.5,
            alpha: Math.random() * 0.65 + 0.15,
            twinkleSpeed: Math.random() * 0.02 + 0.008,
            phase: Math.random() * Math.PI * 2,
            vy: -(Math.random() * 0.25 + 0.08)
        });
    }
}

function spawnHeartBurst(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = Math.random() * 2.4 + 0.9;
        burstParticles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            decay: Math.random() * 0.025 + 0.018,
            size: Math.random() * 2.6 + 1.2
        });
    }
}

function drawHeartGuides(width, height) {
    if (!heartGuides) return;
    heartGuides.setAttribute('viewBox', `0 0 ${width} ${height}`);
    heartGuides.innerHTML = '';

    const cx = width / 2;
    const cy = height / 2 + heartState.centerYOffset;

    HEART_LAYERS.forEach((layer) => {
        const points = [];
        const steps = 140;

        for (let i = 0; i <= steps; i++) {
            const pt = getHeartPointAt(i / steps);
            const px = cx + pt.x * heartState.baseRadius * layer.scale;
            const py = cy + pt.y * heartState.baseRadius * layer.scale;
            points.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
        }

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', points.join(' ') + ' Z');
        path.setAttribute('class', 'heart-guide-path');
        heartGuides.appendChild(path);
    });
}

function updateHeartLayout() {
    if (!heartStageCard || !sparkleCanvas) return;
    const width = heartStageCard.clientWidth;
    const height = heartStageCard.clientHeight;
    if (width === 0 || height === 0) return;

    sparkleCanvas.width = width;
    sparkleCanvas.height = height;

    const minSide = Math.min(width, height);
    heartState.baseRadius = Math.max(8.2, Math.min(minSide / 38, 16.5));
    heartState.centerYOffset = height * 0.025;

    initHeartAmbientStars(width, height);
    drawHeartGuides(width, height);
}

function renderHeartParticles() {
    if (!sparkleCtx || !sparkleCanvas || !heartStageCard) return;
    sparkleCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

    const accentColor = getComputedStyle(heartStageCard)
        .getPropertyValue('--heart-accent-2')
        .trim();

    for (const s of ambientStars) {
        s.phase += s.twinkleSpeed;
        s.y += s.vy;
        if (s.y < -10) {
            s.y = sparkleCanvas.height + 10;
            s.x = Math.random() * sparkleCanvas.width;
        }

        const currentAlpha = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        sparkleCtx.beginPath();
        sparkleCtx.fillStyle = `rgba(255, 240, 246, ${currentAlpha.toFixed(3)})`;
        sparkleCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sparkleCtx.fill();
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= p.decay;

        if (p.life <= 0) {
            burstParticles.splice(i, 1);
            continue;
        }

        sparkleCtx.save();
        sparkleCtx.globalAlpha = p.life;
        sparkleCtx.fillStyle = accentColor || '#ff8fa3';
        sparkleCtx.shadowColor = accentColor || '#ff4d79';
        sparkleCtx.shadowBlur = 10;
        sparkleCtx.beginPath();
        sparkleCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        sparkleCtx.fill();
        sparkleCtx.restore();
    }
}

function animateHeart(now) {
    if (!heartView || heartView.hidden) {
        heartAnimId = null;
        return;
    }

    const dt = Math.min((now - lastHeartTime) / 1000, 0.05);
    lastHeartTime = now;

    heartState.slowFactor += (heartState.targetSlowFactor - heartState.slowFactor) * 0.1;
    const baseStep = 0.028 * heartState.speed * heartState.slowFactor * dt;

    for (const item of wordItems) {
        if (heartState.isPlaying) {
            item.progress =
                (item.progress + baseStep * item.speedFactor * item.direction + 1) % 1;
        }

        const pt = getHeartPointAt(item.progress);
        const x = pt.x * heartState.baseRadius * item.scale;
        const y = pt.y * heartState.baseRadius * item.scale + heartState.centerYOffset;

        const rotation =
            heartState.orientation === 'tangent' ? `${pt.angle.toFixed(4)}rad` : '0rad';

        item.el.style.transform =
            `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation})`;
    }

    renderHeartParticles();
    heartAnimId = requestAnimationFrame(animateHeart);
}

function startHeartAnimation() {
    stopHeartAnimation();
    updateHeartLayout();
    lastHeartTime = performance.now();
    heartAnimId = requestAnimationFrame(animateHeart);
}

function stopHeartAnimation() {
    if (heartAnimId) {
        cancelAnimationFrame(heartAnimId);
        heartAnimId = null;
    }
}

function openHeartView() {
    closeSettings();
    if (flightAssembly) flightAssembly.hidden = true;
    if (heartView) heartView.hidden = false;
    if (backToLetterBtn) backToLetterBtn.hidden = false;

    requestAnimationFrame(() => {
        startHeartAnimation();
    });
}

function closeHeartView() {
    closeSettings();
    stopHeartAnimation();
    if (heartView) heartView.hidden = true;
    if (backToLetterBtn) backToLetterBtn.hidden = true;
    if (flightAssembly) flightAssembly.hidden = false;
}

/* تهيئة بيانات القلب مرة واحدة عند التحميل */
buildHeartLookup();
createHeartWords();

/* ================= فتح وإغلاق لوحة الإعدادات ================= */
function closeSettings() {
    if (!settingsPanel || !settingsBtn) return;
    settingsPanel.hidden = true;
    settingsBtn.classList.remove('active');
    settingsBtn.setAttribute('aria-expanded', 'false');
}

function openSettings() {
    if (!settingsPanel || !settingsBtn) return;
    settingsPanel.hidden = false;
    settingsBtn.classList.add('active');
    settingsBtn.setAttribute('aria-expanded', 'true');
}

function toggleSettings(e) {
    if (e) e.stopPropagation();
    if (!settingsPanel) return;
    if (settingsPanel.hidden) {
        openSettings();
    } else {
        closeSettings();
    }
}

/* ================= ربط أحداث القلب والإعدادات ================= */
if (openHeartBtn) {
    openHeartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        spawnClickHearts(e.clientX, e.clientY, 8);
        openHeartView();
    });
}

if (backToLetterBtn) {
    backToLetterBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHeartView();
    });
}

if (settingsBtn) {
    settingsBtn.addEventListener('click', toggleSettings);
}

if (closeSettingsBtn) {
    closeSettingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSettings();
    });
}

if (settingsPanel) {
    ['click', 'pointerdown', 'touchstart', 'touchmove'].forEach((evt) => {
        settingsPanel.addEventListener(evt, (e) => {
            e.stopPropagation();
        }, { passive: true });
    });
}

if (togglePlayBtn) {
    togglePlayBtn.addEventListener('click', () => {
        heartState.isPlaying = !heartState.isPlaying;
        togglePlayBtn.textContent = heartState.isPlaying ? 'إيقاف مؤقت' : 'تشغيل الحركة';
    });
}

if (speedRange) {
    speedRange.addEventListener('input', () => {
        heartState.speed = parseFloat(speedRange.value);
        if (speedValue) speedValue.textContent = `${heartState.speed.toFixed(1)}x`;
    });
}

document.querySelectorAll('.chip-grid').forEach((group) => {
    const controlType = group.dataset.control;

    group.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;

        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');

        const val = btn.dataset.value;

        if (controlType === 'font' && heartStageCard) {
            heartStageCard.classList.remove('font-ruqaa', 'font-amiri', 'font-modern');
            heartStageCard.classList.add(val);
            heartState.font = val;
        } else if (controlType === 'theme' && heartStageCard) {
            heartStageCard.classList.remove(
                'theme-red',
                'theme-pink',
                'theme-gold',
                'theme-rainbow'
            );
            heartStageCard.classList.add(val);
            heartState.theme = val;
            applyHeartWordColors();
        } else if (controlType === 'orientation') {
            heartState.orientation = val;
        }
    });
});

if (toggleRosesRain) {
    toggleRosesRain.addEventListener('change', (e) => {
        rosesRainEnabled = e.target.checked;
        if (rosesRainEnabled && overlay && !overlay.hidden) {
            startHeartsRain();
        } else {
            stopHeartsRain();
        }
    });
}

if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener('click', () => {
        heartState.isPlaying = true;
        heartState.speed = 1.0;
        heartState.orientation = 'horizontal';
        heartState.theme = 'theme-red';
        heartState.font = 'font-ruqaa';
        rosesRainEnabled = true;

        if (togglePlayBtn) togglePlayBtn.textContent = 'إيقاف مؤقت';
        if (speedRange) speedRange.value = '1';
        if (speedValue) speedValue.textContent = '1.0x';
        if (toggleRosesRain) toggleRosesRain.checked = true;

        if (heartStageCard) {
            heartStageCard.classList.remove(
                'font-ruqaa',
                'font-amiri',
                'font-modern',
                'theme-red',
                'theme-pink',
                'theme-gold',
                'theme-rainbow'
            );
            heartStageCard.classList.add('font-ruqaa', 'theme-red');
        }

        document.querySelectorAll('.chip-grid').forEach((group) => {
            const type = group.dataset.control;
            const defaultVal =
                type === 'font'
                    ? 'font-ruqaa'
                    : type === 'theme'
                        ? 'theme-red'
                        : 'horizontal';
            group.querySelectorAll('.chip').forEach((c) => {
                c.classList.toggle('active', c.dataset.value === defaultVal);
            });
        });

        applyHeartWordColors();
        if (overlay && !overlay.hidden) {
            startHeartsRain();
        }
    });
}

/* ================= معالج الصوت المخصص لدعم الآيفون والآيباد والكمبيوتر ================= */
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

/* ================= الورود الطائرة في الخلفية ================= */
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

/* ================= تأثير الميل ثلاثي الأبعاد للبطاقة على الكمبيوتر ================= */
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

/* ================= انفجار الورود عند الفتح ================= */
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

/* ================= تطاير قلوب صغيرة عند النقر أو اللمس ================= */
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

/* ================= تأثير الآلة الكاتبة للرسالة ================= */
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

/* ================= تحديث مؤشر نبض الموسيقى ================= */
function updateEqualizer() {
    if (!equalizer || !song) return;
    const currentVol = volumeSlider ? parseFloat(volumeSlider.value) : 0.85;
    const isPlaying = !song.paused && !song.muted && currentVol > 0;
    equalizer.classList.toggle('playing', isPlaying);
}

if (song) {
    song.addEventListener('play', updateEqualizer);
    song.addEventListener('pause', updateEqualizer);
}

/* ================= التحقق من كلمة السر ================= */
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

        closeSettings();
        closeHeartView();

        gate.hidden = true;
        overlay.hidden = false;
        if (rosesRainEnabled) {
            startHeartsRain();
        }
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

/* ================= زر الهمسات المتجددة ================= */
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

/* ================= النقر في شاشة الرسالة لتطاير القلوب وإغلاق الإعدادات ================= */
if (overlay) {
    overlay.addEventListener('click', (e) => {
        if (settingsPanel && !settingsPanel.hidden && !e.target.closest('#settingsPanel, #settingsBtn')) {
            closeSettings();
        }
        if (e.target.closest('button, a, input, .audio-control-wrap, .settings-panel, #heartStageCard')) return;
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
        closeSettings();
        closeHeartView();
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

/* ================= منع تداخل لمس شريط الصوت مع التمرير أو القلوب ================= */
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

/* ================= شرر لامع حول اسم شيماء ================= */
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

/* ================= شرر يتبع مؤشر الماوس أو لمس الشاشة ================= */
let lastMoveTime = 0;
window.addEventListener('pointermove', (e) => {
    if (e.target && e.target.closest && e.target.closest('.audio-control-wrap, .settings-panel')) return;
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

/* ================= تساقط الورد فوق الرسالة ================= */
function startHeartsRain() {
    stopHeartsRain();
    if (!heartsRain || !rosesRainEnabled) return;

    const mobile = isSmallScreen();
    const intervalMs = mobile ? 520 : 360;

    rainTimer = setInterval(() => {
        if (!heartsRain || (overlay && overlay.hidden) || !rosesRainEnabled) return;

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

/* ================= جزيئات الخلفية ================= */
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
        if (heartView && !heartView.hidden) {
            updateHeartLayout();
        }
    }, 200);
});