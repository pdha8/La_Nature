const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const dotsContainer = document.querySelector('.dots');
const slides = document.querySelectorAll('.slide');
const numberOfSlides = slides.length;
let slideNumber = 0;

// Un point par diapositive, créé automatiquement
const dots = Array.from(slides, (slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', slide.querySelector('.content h3').textContent);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
    return dot;
});

function goTo(index) {
    // Boucle : après la dernière on revient à la première, et inversement
    slideNumber = (index + numberOfSlides) % numberOfSlides;

    slides.forEach((slide, i) => {
        const isActive = i === slideNumber;
        slide.classList.toggle('active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
    });

    dots.forEach((dot, i) => {
        const isActive = i === slideNumber;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
    });
}

const next = () => goTo(slideNumber + 1);
const prev = () => goTo(slideNumber - 1);

// Boutons précédent / suivant
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

// Flèches du clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
});

// Balayage tactile sur mobile
let touchStartX = null;
const banner = document.querySelector('.banner');

banner.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

banner.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 50) {
        deltaX < 0 ? next() : prev();
    }
    touchStartX = null;
});

goTo(0);
