/* =========================================================
   O'ZBEK TO'Y TAKLIFNOMASI — INTERAKTIV LOGIKA
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    initEnvelope();
    initBook();
    initCountdown();
    initRSVP();
    initMusicBtn();
});

/* =========================================================
   1) ENVELOPE → BOOK TRANSITION
   ========================================================= */
function initEnvelope() {
    const stageEnv  = document.getElementById('stageEnvelope');
    const stageBook = document.getElementById('stageBook');
    const envelope  = document.getElementById('envelope');
    const wax       = document.getElementById('waxSeal');
    const hint      = document.getElementById('stageHint');
    const closeBtn  = document.getElementById('closeBook');
    if (!wax) return;

    let isOpen = false;

    function openEnvelope() {
        if (isOpen) return;
        isOpen = true;

        // Hide hint immediately
        if (hint) hint.style.opacity = '0';

        // Subtle haptic on mobile
        if (navigator.vibrate) navigator.vibrate(40);

        // 1) Break wax
        wax.classList.add('is-breaking');
        wax.style.pointerEvents = 'none';

        // 2) After wax breaks, open flap + fade body
        setTimeout(() => {
            envelope.parentElement.classList.add('is-opening');
            envelope.classList.add('is-opening');
        }, 380);

        // 3) After flap opens, switch to book
        setTimeout(() => {
            stageEnv.classList.add('is-hidden');
            stageBook.classList.add('is-active');
            window.scrollTo({ top: 0, behavior: 'instant' });
            playSwoosh();
        }, 1600);
    }

    function closeEnvelope() {
        isOpen = false;
        stageBook.classList.remove('is-active');
        stageEnv.classList.remove('is-hidden');
        envelope.parentElement.classList.remove('is-opening');
        envelope.classList.remove('is-opening');
        wax.classList.remove('is-breaking');
        wax.style.pointerEvents = '';
        if (hint) hint.style.opacity = '';

        // Reset all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('flipped'));
        updateDots(1);
    }

    wax.addEventListener('click', openEnvelope);

    // Allow keyboard
    wax.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openEnvelope();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeEnvelope);
    }
}

/* =========================================================
   2) BOOK / PAGE FLIPPING
   ========================================================= */
function initBook() {
    const book = document.getElementById('book');
    const pages = Array.from(document.querySelectorAll('.page'));
    const prevBtn = document.getElementById('navPrev');
    const nextBtn = document.getElementById('navNext');
    const dotsContainer = document.getElementById('pageDots');
    if (!book || pages.length === 0) return;

    let current = 1;
    const total = pages.length;

    // Build dots
    for (let i = 1; i <= total; i++) {
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 1 ? ' active' : '');
        dot.dataset.page = i;
        dot.setAttribute('aria-label', `Sahifa ${i}`);
        dot.addEventListener('click', () => goToPage(i));
        dotsContainer.appendChild(dot);
    }

    function updateUI() {
        prevBtn.disabled = current === 1;
        nextBtn.disabled = current === total;
        updateDots(current);
    }

    function goToPage(target) {
        if (target < 1 || target > total || target === current) return;
        playFlipSound();

        // Subtle haptic
        if (navigator.vibrate) navigator.vibrate(15);

        if (target > current) {
            // forward — flip pages from current up to target-1
            for (let i = current; i < target; i++) {
                const page = pages[i - 1];
                if (page) {
                    setTimeout(() => page.classList.add('flipped'), (i - current) * 100);
                }
            }
        } else {
            // backward — un-flip pages from current-1 down to target
            for (let i = current - 1; i >= target; i--) {
                const page = pages[i - 1];
                if (page) {
                    setTimeout(() => page.classList.remove('flipped'), (current - 1 - i) * 100);
                }
            }
        }
        current = target;
        updateUI();
    }

    nextBtn.addEventListener('click', () => goToPage(current + 1));
    prevBtn.addEventListener('click', () => goToPage(current - 1));

    // Next buttons inside pages
    document.querySelectorAll('[data-next]').forEach(btn => {
        btn.addEventListener('click', () => goToPage(current + 1));
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!document.getElementById('stageBook').classList.contains('is-active')) return;
        if (e.key === 'ArrowRight') goToPage(current + 1);
        if (e.key === 'ArrowLeft') goToPage(current - 1);
    });

    // Swipe gestures
    let touchStartX = 0, touchEndX = 0;
    book.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    book.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) < 50) return;
        if (diff > 0) goToPage(current + 1);
        else goToPage(current - 1);
    }, { passive: true });

    // Click on page edges
    pages.forEach((page, idx) => {
        page.addEventListener('click', (e) => {
            // Don't trigger on buttons/inputs
            if (e.target.closest('button, input, textarea, a, label')) return;
            const rect = page.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const w = rect.width;
            // Right 30% → next, Left 30% → prev
            if (x > w * 0.7) {
                goToPage(current + 1);
            } else if (x < w * 0.3) {
                goToPage(current - 1);
            }
        });
    });

    updateUI();
}

function updateDots(current) {
    document.querySelectorAll('.dot').forEach(dot => {
        dot.classList.toggle('active', +dot.dataset.page === current);
    });
}

/* =========================================================
   3) COUNTDOWN
   ========================================================= */
function initCountdown() {
    // O'zgartirish: o'z to'y sanangizni shu yerga yozing
    const target = new Date('2026-06-15T17:00:00').getTime();
    const elD = document.getElementById('cdD');
    const elH = document.getElementById('cdH');
    const elM = document.getElementById('cdM');
    const elS = document.getElementById('cdS');
    if (!elD) return;

    function tick() {
        const now = Date.now();
        const diff = target - now;
        if (diff <= 0) {
            elD.textContent = '0'; elH.textContent = '0'; elM.textContent = '0'; elS.textContent = '0';
            return;
        }
        const days  = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins  = Math.floor((diff % 3600000) / 60000);
        const secs  = Math.floor((diff % 60000) / 1000);
        elD.textContent = String(days);
        elH.textContent = String(hours).padStart(2, '0');
        elM.textContent = String(mins).padStart(2, '0');
        elS.textContent = String(secs).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
}

/* =========================================================
   4) RSVP FORM
   ========================================================= */
function initRSVP() {
    const form = document.getElementById('rsvpForm');
    const thanks = document.getElementById('rsvpThanks');
    if (!form) return;

    // Counter buttons
    const counterBtns = form.querySelectorAll('.counter button');
    const guests = document.getElementById('guests');

    counterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            let v = parseInt(guests.value) || 1;
            if (btn.dataset.act === 'inc' && v < 10) v++;
            if (btn.dataset.act === 'dec' && v > 1) v--;
            guests.value = v;

            // Pop animation
            guests.style.transform = 'scale(1.15)';
            setTimeout(() => guests.style.transform = '', 200);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        console.log('RSVP submitted:', data);

        // Persist
        const list = JSON.parse(localStorage.getItem('rsvp_responses') || '[]');
        list.push({ ...data, at: new Date().toISOString() });
        localStorage.setItem('rsvp_responses', JSON.stringify(list));

        // Show thanks
        form.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        form.style.opacity = '0';
        form.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            form.style.display = 'none';
            thanks.classList.add('show');
        }, 500);
    });
}

/* =========================================================
   5) MUSIC BUTTON (placeholder)
   ========================================================= */
function initMusicBtn() {
    const btn = document.getElementById('musicBtn');
    if (!btn) return;
    btn.classList.add('muted');

    // Audio kontextiga foydalanuvchi qachondir click qilganda yaratamiz
    let audio = null;
    let playing = false;

    btn.addEventListener('click', () => {
        // Real musiqa qo'shmoqchi bo'lsangiz:
        // if (!audio) { audio = new Audio('uzbek-traditional.mp3'); audio.loop = true; audio.volume = 0.3; }
        // if (playing) audio.pause(); else audio.play();
        playing = !playing;
        btn.classList.toggle('muted', !playing);

        btn.style.transform = 'scale(0.85)';
        setTimeout(() => btn.style.transform = '', 200);
    });
}

/* =========================================================
   6) SUBTLE SOUND EFFECTS (Web Audio API)
   ========================================================= */
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            return null;
        }
    }
    return audioCtx;
}

function playSwoosh() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    } catch (e) {}
}

function playFlipSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
        // Paper-like crinkle: short burst of filtered noise
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1200;

        const gain = ctx.createGain();
        gain.gain.value = 0.04;

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
    } catch (e) {}
}
