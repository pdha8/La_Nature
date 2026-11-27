// =========================================================
// La Nature – interactions
// =========================================================

const header = document.querySelector('.header');
const banner = document.querySelector('.banner');
const slider = banner.querySelector('.slider');
const slides = Array.from(banner.querySelectorAll('.slide'));
const dotsContainer = banner.querySelector('.dots');
const prevBtn = banner.querySelector('.prev-btn');
const nextBtn = banner.querySelector('.next-btn');
const pauseBtn = banner.querySelector('.pause-btn');
const numberOfSlides = slides.length;
let slideNumber = 0;

/* ---------------------------------------------------------
   Diaporama
   --------------------------------------------------------- */

// Un point par diapositive, créé automatiquement
const dots = slides.map((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Afficher ' + slide.querySelector('.content h3').textContent);
    dot.innerHTML = '<span class="dot-track"><span class="dot-fill"></span></span>';
    dot.addEventListener('click', () => goTo(i, true));
    dotsContainer.appendChild(dot);
    return dot;
});

function goTo(index, byUser = false) {
    // Boucle : après la dernière on revient à la première, et inversement
    slideNumber = (index + numberOfSlides) % numberOfSlides;

    slides.forEach((slide, i) => {
        const isActive = i === slideNumber;
        slide.classList.toggle('active', isActive);
        slide.inert = !isActive; // les liens des diapositives cachées ne reçoivent pas le focus
    });

    dots.forEach((dot, i) => {
        const isActive = i === slideNumber;
        dot.classList.toggle('active', isActive);
        if (isActive) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
    });

    // Les lecteurs d'écran n'annoncent la diapositive que si on l'a choisie
    slider.setAttribute('aria-live', byUser ? 'polite' : 'off');
}

const next = (byUser) => goTo(slideNumber + 1, byUser);
const prev = (byUser) => goTo(slideNumber - 1, byUser);

nextBtn.addEventListener('click', () => next(true));
prevBtn.addEventListener('click', () => prev(true));

/* ---------------------------------------------------------
   Défilement automatique
   La barre du point actif est une animation CSS : quand elle
   arrive au bout, on passe à la diapositive suivante.
   --------------------------------------------------------- */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pauseReasons = new Set();

function setPaused(reason, paused) {
    if (paused) pauseReasons.add(reason);
    else pauseReasons.delete(reason);
    banner.classList.toggle('is-paused', pauseReasons.size > 0);
}

function updateAutoplay() {
    const enabled = !reducedMotion.matches;
    banner.classList.toggle('autoplay', enabled);
    pauseBtn.hidden = !enabled;
}

dotsContainer.addEventListener('animationend', (e) => {
    if (e.animationName === 'dot-progress') next(false);
});

pauseBtn.addEventListener('click', () => {
    const paused = !pauseReasons.has('user');
    setPaused('user', paused);
    pauseBtn.setAttribute('aria-label', paused ? 'Reprendre le défilement automatique' : 'Mettre en pause le défilement automatique');
    pauseBtn.querySelector('i').className = paused ? 'bx bx-play' : 'bx bx-pause';
});

// Pause pendant qu'on lit le texte ou qu'on utilise les commandes à la souris
banner.querySelectorAll('.content, .navigation').forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') setPaused('hover', true);
    });
    el.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') setPaused('hover', false);
    });
});

// Pause quand on navigue au clavier dans le diaporama
banner.addEventListener('focusin', (e) => {
    if (e.target.matches(':focus-visible')) setPaused('focus', true);
});
banner.addEventListener('focusout', (e) => {
    if (!banner.contains(e.relatedTarget)) setPaused('focus', false);
});

// Pause quand l'onglet est caché ou que le diaporama n'est plus à l'écran
document.addEventListener('visibilitychange', () => setPaused('hidden', document.hidden));
setPaused('hidden', document.hidden);

if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
        setPaused('offscreen', entry.intersectionRatio < 0.4);
    }, { threshold: [0, 0.4, 1] }).observe(banner);
}

if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', updateAutoplay);

/* ---------------------------------------------------------
   Clavier et balayage tactile
   --------------------------------------------------------- */

document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('input, select, textarea, [contenteditable]')) return;
    if (pauseReasons.has('offscreen') || header.classList.contains('menu-open')) return;

    if (e.key === 'ArrowRight') next(true);
    else if (e.key === 'ArrowLeft') prev(true);
});

let touchStart = null;

banner.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });

banner.addEventListener('touchend', (e) => {
    if (!touchStart) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    touchStart = null;

    // Seulement un vrai geste horizontal, pour ne pas gêner le défilement de la page
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
        if (deltaX < 0) next(true);
        else prev(true);
    }
}, { passive: true });

/* ---------------------------------------------------------
   En-tête et menu mobile
   --------------------------------------------------------- */

const menuToggle = header.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
const pageParts = document.querySelectorAll('main, footer');

function setMenu(open) {
    header.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('menu-locked', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menuToggle.querySelector('i').className = open ? 'bx bx-x' : 'bx bx-menu';
    pageParts.forEach((el) => { el.inert = open; });
    setPaused('menu', open);
}

menuToggle.addEventListener('click', () => {
    const open = !header.classList.contains('menu-open');
    setMenu(open);
    if (open) menu.querySelector('a').focus();
});

menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && header.classList.contains('menu-open')) setMenu(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        setMenu(false);
        menuToggle.focus();
    }
});

// Si on agrandit la fenêtre, le menu mobile se referme tout seul
const desktopQuery = window.matchMedia('(min-width: 901px)');
if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
    });
}

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* ---------------------------------------------------------
   Formulaires (Réservation et Contact)
   Sans adresse d'envoi, ce sont des démonstrations : on vérifie
   les champs et on affiche une confirmation, rien n'est envoyé.
   Pour recevoir les messages, ajoutez par exemple
   data-endpoint="https://formspree.io/f/xxxx" sur le <form>.
   --------------------------------------------------------- */

const forestSelect = document.getElementById('res-forest');
const dateInput = document.getElementById('res-date');

// Pas de date de départ dans le passé
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

function errorFor(field) {
    const v = field.validity;
    if (field.required && !field.value.trim()) return field.dataset.missing || 'Ce champ est obligatoire.';
    if (v.valid) return '';
    if (v.typeMismatch) return 'Cette adresse e-mail ne semble pas valide.';
    if (v.rangeUnderflow) {
        return field.type === 'date' ? 'Choisissez une date à partir d’aujourd’hui.' : 'Au moins ' + field.min + '.';
    }
    if (v.rangeOverflow) return 'Au maximum ' + field.max + ' voyageurs.';
    if (v.stepMismatch || v.badInput) return field.type === 'number' ? 'Indiquez un nombre entier.' : 'Valeur invalide.';
    return 'Valeur invalide.';
}

function showError(field, message) {
    const errorEl = document.getElementById(field.id + '-error');
    if (errorEl) errorEl.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
}

function showStatus(form, title, text, note, isError = false) {
    const status = form.querySelector('.form-status');
    const strong = document.createElement('strong');
    strong.textContent = title;
    const body = document.createTextNode(' ' + text);
    const parts = [strong, body];
    if (note) {
        const small = document.createElement('small');
        small.textContent = note;
        parts.push(small);
    }
    status.replaceChildren(...parts);
    status.classList.toggle('is-error', isError);
}

function summary(form, data) {
    const name = data.get('nom').trim();
    if (form.id === 'reservation-form') {
        const forest = forestSelect.options[forestSelect.selectedIndex].text;
        const date = new Date(data.get('date') + 'T12:00:00').toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
        const people = Number(data.get('voyageurs'));
        return {
            title: 'Merci, ' + name + ' !',
            text: 'Votre demande pour la ' + forest.charAt(0).toLowerCase() + forest.slice(1) +
                ' le ' + date + ', pour ' + people + (people > 1 ? ' voyageurs' : ' voyageur') + ', est bien notée.',
        };
    }
    return { title: 'Merci, ' + name + ' !', text: 'Votre message est bien noté.' };
}

document.querySelectorAll('form.form').forEach((form) => {
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        let firstInvalid = null;
        fields.forEach((field) => {
            const message = errorFor(field);
            showError(field, message);
            if (message && !firstInvalid) firstInvalid = field;
        });

        if (firstInvalid) {
            form.querySelector('.form-status').replaceChildren();
            firstInvalid.focus();
            return;
        }

        const data = new FormData(form);
        const { title, text } = summary(form, data);
        const endpoint = form.dataset.endpoint;

        if (!endpoint) {
            showStatus(form, title, text, 'Site de démonstration : aucune donnée n’a été envoyée.');
            form.reset();
            return;
        }

        submitBtn.disabled = true;
        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' },
            });
            if (!response.ok) throw new Error(response.statusText);
            showStatus(form, title, text);
            form.reset();
        } catch (error) {
            showStatus(form, 'Oups…', 'L’envoi n’a pas fonctionné. Réessayez dans un instant.', null, true);
        } finally {
            submitBtn.disabled = false;
        }
    });

    // L'erreur disparaît dès que le champ est corrigé
    form.addEventListener('input', (e) => {
        if (e.target.hasAttribute('aria-invalid')) showError(e.target, errorFor(e.target));
    });
});

// « Préparer une visite » présélectionne la forêt dans le formulaire
document.querySelectorAll('[data-forest]').forEach((link) => {
    link.addEventListener('click', () => {
        forestSelect.value = link.dataset.forest;
        showError(forestSelect, '');
    });
});

/* ---------------------------------------------------------
   Divers
   --------------------------------------------------------- */

document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
});

// Les sections apparaissent en douceur quand on les atteint
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach((el) => revealObserver.observe(el));
} else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
}

updateAutoplay();
goTo(0);
