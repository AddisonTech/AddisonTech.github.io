/* ============================================================
   AOS - Animate On Scroll
   ============================================================ */
AOS.init({
    duration: 680,
    easing: 'ease-out-cubic',
    once: true,
    offset: 70,
});

/* ============================================================
   Navbar - scroll state
   ============================================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ============================================================
   Mobile nav toggle
   ============================================================ */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close on backdrop click (tap outside drawer)
document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !navToggle.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
});

/* ============================================================
   Active nav link on scroll
   ============================================================ */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navAnchors.forEach(a => a.classList.remove('active'));
            const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (match) match.classList.add('active');
        }
    });
}, { threshold: 0.35, rootMargin: '-60px 0px 0px 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ============================================================
   Typewriter - hero subtitle
   ============================================================ */
const PHRASES = [
    'Controls Manager',
    'Data Center BMS & EPMS',
    'Ignition Gold',
    'Applied AI',
    'Mechatronics → Machine Learning',
];
// Non-breaking space before each dot so a wrap never starts a line with one
const STATIC_TITLE = 'Controls Manager · Data Center BMS & EPMS · Ignition Gold · Applied AI';

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;
const typedEl = document.getElementById('typedText');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function makeCursor() {
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    return cursor;
}

function renderTyped(text) {
    // Rebuild inner: text + permanent cursor span
    typedEl.textContent = text;
    typedEl.appendChild(makeCursor());
}

function renderStatic() {
    // One inline line so the cursor follows the last word if the text wraps
    const line = document.createElement('span');
    line.textContent = STATIC_TITLE;
    const cursor = makeCursor();
    cursor.style.marginLeft = '2px';
    line.appendChild(cursor);
    typedEl.replaceChildren(line);
}

function typeStep() {
    const phrase = PHRASES[phraseIdx];

    if (deleting) {
        charIdx--;
    } else {
        charIdx++;
    }

    renderTyped(phrase.substring(0, charIdx));

    let delay = deleting ? 38 : 68;

    if (!deleting && charIdx === phrase.length) {
        delay    = 2200;
        deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % PHRASES.length;
        delay     = 320;
    }

    setTimeout(typeStep, delay);
}

if (typedEl) {
    if (reduceMotion) {
        renderStatic();
    } else {
        // Small initial delay so the page has settled
        setTimeout(typeStep, 600);
    }
}

/* ============================================================
   Back to Top Button
   ============================================================ */
const backToTop = document.getElementById('back-to-top');

if (backToTop) {
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
