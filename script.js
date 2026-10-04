/* ==========================================================================
   AMBER & OAK CAFÉ — SCRIPT
   Modular vanilla JS. Each feature lives in its own init function and is
   called once from the bottom of the file once the DOM is ready.
   ========================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const API_BASE_URL = 'http://localhost:3000';

    initStickyNavbar();
    initMobileNav();
    initActiveNavHighlight();
    initSmoothScroll();
    initRippleButtons();
    initScrollReveal();
    initStatCounters();
    initParallaxHero();
    initMenuFilter();
    initGalleryLightbox();
    initTestimonialSlider();
    initReservationModal();
    initContactFormValidation();
    initNewsletterValidation();
    initBackToTop();
    initFooterYear();
    loadMenuFromAPI();

    /* ---------------------------------------------------------------------
       1. Sticky navbar — adds blur/shadow class once the page scrolls down
    --------------------------------------------------------------------- */
    function initStickyNavbar() {
        const header = document.getElementById('siteHeader');
        if (!header) return;

        const toggle = () => {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        toggle();
        window.addEventListener('scroll', toggle, { passive: true });
    }

    /* ---------------------------------------------------------------------
       2. Mobile navigation — hamburger toggle + overlay + escape/close
    --------------------------------------------------------------------- */
    function initMobileNav() {
        const hamburger = document.getElementById('hamburgerBtn');
        const navLinks = document.getElementById('navLinks');
        const overlay = document.getElementById('navOverlay');
        if (!hamburger || !navLinks || !overlay) return;

        const closeNav = () => {
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Open menu');
            navLinks.classList.remove('is-open');
            overlay.classList.remove('is-visible');
            document.body.style.overflow = '';
        };

        const openNav = () => {
            hamburger.setAttribute('aria-expanded', 'true');
            hamburger.setAttribute('aria-label', 'Close menu');
            navLinks.classList.add('is-open');
            overlay.classList.add('is-visible');
            document.body.style.overflow = 'hidden';
        };

        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('is-open');
            isOpen ? closeNav() : openNav();
        });

        overlay.addEventListener('click', closeNav);

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeNav);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeNav();
        });
    }

    /* ---------------------------------------------------------------------
       3. Active nav highlighting — tracks which section is in view
    --------------------------------------------------------------------- */
    function initActiveNavHighlight() {
        const sections = document.querySelectorAll('main section[id]');
        const navLinkEls = document.querySelectorAll('.nav-link[data-nav]');
        if (!sections.length || !navLinkEls.length) return;

        const setActive = (id) => {
            navLinkEls.forEach(link => {
                const matches = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('is-active', matches);
                if (matches) link.setAttribute('aria-current', 'page');
                else link.removeAttribute('aria-current');
            });
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

        sections.forEach(section => observer.observe(section));
    }

    /* ---------------------------------------------------------------------
       4. Smooth scrolling for in-page nav links
    --------------------------------------------------------------------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (!targetId || targetId === '#') return;
                const target = document.querySelector(targetId);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start'
                });
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            });
        });
    }

    /* ---------------------------------------------------------------------
       5. Ripple effect for any element with the .ripple class
    --------------------------------------------------------------------- */
    function initRippleButtons() {
        document.querySelectorAll('.ripple').forEach(enableRipple);
    }

    // Shared so loadMenuFromAPI() can attach the same effect to cards that
    // don't exist yet when initRippleButtons() first runs.
    function enableRipple(btn) {
        btn.addEventListener('click', function (e) {
            if (prefersReducedMotion) return;
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            this.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    }

    /* ---------------------------------------------------------------------
       6. Scroll reveal — IntersectionObserver toggles .is-visible
          Handles both single [data-reveal] blocks and staggered groups
    --------------------------------------------------------------------- */
    function initScrollReveal() {
        const revealEls = document.querySelectorAll('[data-reveal]');
        const staggerGroups = new Map(); // parent -> array of stagger children

        document.querySelectorAll('.reveal-stagger').forEach(el => {
            const parent = el.parentElement;
            if (!staggerGroups.has(parent)) staggerGroups.set(parent, []);
            staggerGroups.get(parent).push(el);
        });

        if (prefersReducedMotion) {
            revealEls.forEach(el => el.classList.add('is-visible'));
            document.querySelectorAll('.reveal-stagger').forEach(el => el.classList.add('is-visible'));
            return;
        }

        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const delay = el.dataset.revealDelay;
                if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
                el.classList.add('is-visible');
                obs.unobserve(el);
            });
        }, { threshold: 0.15 });

        revealEls.forEach(el => revealObserver.observe(el));

        staggerGroups.forEach((children) => {
            const groupObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    children.forEach((child, i) => {
                        setTimeout(() => child.classList.add('is-visible'), i * 90);
                    });
                    obs.disconnect();
                });
            }, { threshold: 0.1 });
            groupObserver.observe(children[0]);
        });
    }

    /* ---------------------------------------------------------------------
       7. Animated statistic counters — count up once visible
    --------------------------------------------------------------------- */
    function initStatCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (!counters.length) return;

        const animateCounter = (el) => {
            const target = parseFloat(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const isDecimal = el.dataset.decimal === 'true';
            const duration = prefersReducedMotion ? 0 : 1400;
            const start = performance.now();

            const step = (now) => {
                const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
                const value = target * eased;
                el.textContent = (isDecimal ? value.toFixed(1) : Math.round(value)) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };

        const counterObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        counters.forEach(el => counterObserver.observe(el));
    }

    /* ---------------------------------------------------------------------
       8. Subtle parallax drift on the hero image while scrolling
    --------------------------------------------------------------------- */
    function initParallaxHero() {
        const parallaxEl = document.querySelector('[data-parallax]');
        if (!parallaxEl || prefersReducedMotion) return;

        let ticking = false;
        const update = () => {
            const rect = parallaxEl.getBoundingClientRect();
            const offset = rect.top * 0.06; // slow, subtle movement
            parallaxEl.style.setProperty('--parallax-y', `${offset}px`);
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        }, { passive: true });
        update();
    }

    /* ---------------------------------------------------------------------
       9. Menu category filter (All / Coffee / Cold Drinks / Desserts)
    --------------------------------------------------------------------- */
    function initMenuFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const emptyMsg = document.getElementById('menuEmpty');
        if (!filterBtns.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('is-active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('is-active');
                btn.setAttribute('aria-selected', 'true');

                const filter = btn.dataset.filter;
                // Queried fresh on every click — the menu cards are now fetched from
                // the API after page load, so a list captured once at startup would
                // always be empty by the time this runs.
                const cards = document.querySelectorAll('.menu-card');
                let visibleCount = 0;

                cards.forEach(card => {
                    const show = filter === 'all' || card.dataset.category === filter;
                    card.style.display = show ? '' : 'none';
                    if (show) visibleCount++;
                });

                if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
            });
        });
    }

    /* ---------------------------------------------------------------------
       10. Gallery lightbox — click a masonry image to view it larger
    --------------------------------------------------------------------- */
    function initGalleryLightbox() {
        const items = Array.from(document.querySelectorAll('.gallery-item'));
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const closeBtn = document.getElementById('lightboxClose');
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');
        if (!items.length || !lightbox || !lightboxImg) return;

        let currentIndex = 0;
        let lastFocused = null;

        const showImage = (index) => {
            currentIndex = (index + items.length) % items.length;
            const item = items[currentIndex];
            lightboxImg.src = item.dataset.full || item.querySelector('img').src;
            lightboxImg.alt = item.querySelector('img').alt || '';
        };

        const openLightbox = (index) => {
            lastFocused = document.activeElement;
            showImage(index);
            lightbox.hidden = false;
            closeBtn.focus();
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            lightbox.hidden = true;
            document.body.style.overflow = '';
            if (lastFocused) lastFocused.focus();
        };

        items.forEach((item, index) => {
            item.addEventListener('click', () => openLightbox(index));
        });

        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
        nextBtn.addEventListener('click', () => showImage(currentIndex + 1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (lightbox.hidden) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        });
    }

    /* ---------------------------------------------------------------------
       11. Testimonial slider — autoplay + manual prev/next/dots
    --------------------------------------------------------------------- */
    function initTestimonialSlider() {
        const track = document.getElementById('testimonialsTrack');
        const dotsWrap = document.getElementById('testimonialDots');
        const prevBtn = document.getElementById('testimonialPrev');
        const nextBtn = document.getElementById('testimonialNext');
        if (!track || !dotsWrap) return;

        const slides = Array.from(track.children);
        let current = 0;
        let autoplayId = null;
        const AUTOPLAY_MS = 6000;

        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
            dot.addEventListener('click', () => goTo(i, true));
            dotsWrap.appendChild(dot);
        });
        const dots = Array.from(dotsWrap.children);

        function render() {
            slides.forEach((slide, i) => {
                slide.classList.toggle('is-active', i === current);
                slide.setAttribute('aria-hidden', i === current ? 'false' : 'true');
            });
            dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
        }

        function goTo(index, isManual) {
            current = (index + slides.length) % slides.length;
            render();
            if (isManual) restartAutoplay();
        }

        function next() { goTo(current + 1); }
        function prev() { goTo(current - 1); }

        function startAutoplay() {
            if (prefersReducedMotion) return;
            autoplayId = setInterval(next, AUTOPLAY_MS);
        }
        function restartAutoplay() {
            clearInterval(autoplayId);
            startAutoplay();
        }

        prevBtn.addEventListener('click', () => { prev(); restartAutoplay(); });
        nextBtn.addEventListener('click', () => { next(); restartAutoplay(); });

        // Pause autoplay when the slider is hovered or focused
        const slider = track.closest('.testimonials-slider');
        slider.addEventListener('mouseenter', () => clearInterval(autoplayId));
        slider.addEventListener('mouseleave', startAutoplay);
        slider.addEventListener('focusin', () => clearInterval(autoplayId));
        slider.addEventListener('focusout', startAutoplay);

        render();
        startAutoplay();
    }

    /* ---------------------------------------------------------------------
       12. Reservation modal — opens from three entry points, traps focus
    --------------------------------------------------------------------- */
    function initReservationModal() {
        const modal = document.getElementById('reservationModal');
        const openTriggers = [
            document.getElementById('reserveNavBtn'),
            document.getElementById('reserveHeroBtn'),
            document.getElementById('reserveCtaBtn')
        ].filter(Boolean);
        const closeBtn = document.getElementById('modalCloseBtn');
        if (!modal || !openTriggers.length) return;

        let lastFocused = null;

        const getFocusable = () => Array.from(
            modal.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])')
        ).filter(el => !el.disabled && el.offsetParent !== null);

        const openModal = () => {
            lastFocused = document.activeElement;
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
            const focusables = getFocusable();
            if (focusables.length) focusables[0].focus();
        };

        const closeModal = () => {
            modal.hidden = true;
            document.body.style.overflow = '';
            if (lastFocused) lastFocused.focus();
        };

        openTriggers.forEach(trigger => trigger.addEventListener('click', openModal));
        closeBtn.addEventListener('click', closeModal);
        modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));

        document.addEventListener('keydown', (e) => {
            if (modal.hidden) return;
            if (e.key === 'Escape') closeModal();

            // Basic focus trap
            if (e.key === 'Tab') {
                const focusables = getFocusable();
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        // Reservation form submit (client-side only demo)
        const form = document.getElementById('reservationForm');
        const successMsg = document.getElementById('reservationSuccess');
        if (!form) return;

        const validators = {
            'rf-name': (v) => v.trim().length >= 2 || 'Please enter your full name.',
            'rf-phone': (v) => /^[\d\s+()-]{7,}$/.test(v.trim()) || 'Please enter a valid phone number.',
            'rf-date': (v) => v !== '' || 'Please choose a date.',
            'rf-time': (v) => v !== '' || 'Please choose a time.',
            'rf-guests': (v) => v !== '' || 'Please select the number of guests.'
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            Object.keys(validators).forEach(id => {
                const field = document.getElementById(id);
                const result = validators[id](field.value);
                setFieldError(field, result === true ? '' : result);
                if (result !== true) isValid = false;
            });

            if (isValid) {
                successMsg.hidden = false;
                form.reset();
                setTimeout(() => {
                    successMsg.hidden = true;
                    closeModal();
                }, 1800);
            }
        });
    }

    /* ---------------------------------------------------------------------
       13. Contact form validation
    --------------------------------------------------------------------- */
    function initContactFormValidation() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        const successMsg = document.getElementById('contactSuccess');

        const validators = {
            'cf-name': (v) => v.trim().length >= 2 || 'Please enter your name.',
            'cf-email': (v) => isValidEmail(v) || 'Please enter a valid email address.',
            'cf-message': (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.'
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            Object.keys(validators).forEach(id => {
                const field = document.getElementById(id);
                const result = validators[id](field.value);
                setFieldError(field, result === true ? '' : result);
                if (result !== true) isValid = false;
            });

            if (isValid) {
                successMsg.hidden = false;
                form.reset();
                setTimeout(() => { successMsg.hidden = true; }, 3500);
            }
        });
    }

    /* ---------------------------------------------------------------------
       14. Newsletter subscription validation
    --------------------------------------------------------------------- */
    function initNewsletterValidation() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;
        const emailField = document.getElementById('nl-email');
        const errorEl = document.getElementById('err-nl-email');
        const successMsg = document.getElementById('newsletterSuccess');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!isValidEmail(emailField.value)) {
                errorEl.textContent = 'Please enter a valid email address.';
                emailField.closest('.form-field') && emailField.closest('.form-field').classList.add('has-error');
                emailField.setAttribute('aria-invalid', 'true');
                return;
            }
            errorEl.textContent = '';
            emailField.removeAttribute('aria-invalid');
            successMsg.hidden = false;
            form.reset();
            setTimeout(() => { successMsg.hidden = true; }, 3500);
        });
    }

    /* ---------------------------------------------------------------------
       15. Back-to-top button
    --------------------------------------------------------------------- */
    function initBackToTop() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            btn.classList.toggle('is-visible', window.scrollY > 480);
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    /* ---------------------------------------------------------------------
       16. Footer year
    --------------------------------------------------------------------- */
    function initFooterYear() {
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }

    /* ---------------------------------------------------------------------
       17. Load the featured menu from the backend API (replaces the old
           hardcoded HTML cards with real data fetched from MongoDB)
    --------------------------------------------------------------------- */
    async function loadMenuFromAPI() {
        const grid = document.getElementById('menuGrid');
        if (!grid) return;

        try {
            const response = await fetch(`${API_BASE_URL}/api/menu`);

            if (!response.ok) {
                throw new Error(`Server responded with status ${response.status}`);
            }

            const items = await response.json();

            if (!items.length) {
                grid.innerHTML = '<p class="menu__empty">No menu items yet — check back soon.</p>';
                return;
            }

            grid.innerHTML = items.map(buildMenuCardHTML).join('');

            // The cards above didn't exist when initRippleButtons() ran earlier,
            // so their "Add to order" buttons need the ripple effect attached now.
            grid.querySelectorAll('.ripple').forEach(enableRipple);

        } catch (error) {
            console.error('Could not load the menu:', error);
            grid.innerHTML = `
        <p class="menu__empty">
          Couldn't load the menu right now. Is the server running at ${API_BASE_URL}?
        </p>`;
        }
    }

    function buildMenuCardHTML(item) {
        return `
      <article class="menu-card" data-category="${item.category}">
        <div class="menu-card-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="menu-card-body">
          <div class="menu-card-head">
            <h3>${item.name}</h3>
            <span class="price">$${item.price.toFixed(2)}</span>
          </div>
          <p>${item.description || ''}</p>
          <div class="menu-card-foot">
            <span class="rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${item.rating}</span>
            <button class="add-btn ripple" aria-label="Add ${item.name} to order">
              <i class="fa-solid fa-plus" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>`;
    }

    /* ---------------------------------------------------------------------
       Shared helpers
    --------------------------------------------------------------------- */
    function isValidEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    function setFieldError(field, message) {
        const wrapper = field.closest('.form-field');
        const errorEl = document.getElementById(`err-${field.id}`);
        if (errorEl) errorEl.textContent = message;
        if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
        field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
});