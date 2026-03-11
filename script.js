/**
 * Onboarding Website Functionality
 * Solution Challenge 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sync Steps Navigation with Scroll
    const navItems = document.querySelectorAll('.step-nav-item');
    const sections = document.querySelectorAll('.step-plain');

    let manualNavClick = false;

    let scrollTimeout;
    const navObserver = new IntersectionObserver((entries) => {
        if (manualNavClick) return;

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const visibleSections = entries.filter(e => e.isIntersecting);

            if (visibleSections.length > 0) {
                // Find the section closest to the sticky top (100px)
                const bestMatch = visibleSections.sort((a, b) => {
                    const aDist = Math.abs(a.boundingClientRect.top - 100);
                    const bDist = Math.abs(b.boundingClientRect.top - 100);
                    return aDist - bDist;
                })[0];
                updateActiveNavItem(bestMatch.target.id);
            }
        }, 100);
    }, {
        threshold: [0, 0.1, 0.2, 0.5, 1.0],
        rootMargin: '-100px 0px -70% 0px'
    });

    sections.forEach(section => navObserver.observe(section));

    function updateActiveNavItem(id) {
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${id}`) {
                item.classList.add('active');
            }
        });
    }

    // 2. Sticky CTA Performance (Bottom Right Button)
    const stickyCta = document.getElementById('stickyCta');
    const heroSection = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        if (window.scrollY > heroBottom + 50) {
            stickyCta.classList.add('visible');
        } else {
            stickyCta.classList.remove('visible');
        }
    });

    // 3. Smooth Anchor Scrolling + Immediate Highlighting
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#step-')) {
                e.preventDefault();
                manualNavClick = true;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    updateActiveNavItem(targetId.substring(1));
                    setTimeout(() => { manualNavClick = false; }, 800);
                }
            } else if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 5. Image Lightbox Modal
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const closeBtn = document.querySelector('.close-modal');

    // Select all screenshots (step placeholders and team showcase images)
    const allImages = document.querySelectorAll('.step-img-placeholder, .showcase-img');

    allImages.forEach(img => {
        img.addEventListener('click', () => {
            // Special check for showcase images: only open if they are active
            if (img.classList.contains('showcase-img') && !img.classList.contains('active')) return;

            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('active'), 10);
            modalImg.src = img.src;
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape button support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    console.log('Solution Challenge Onboarding Site Initialized');
});

/**
 * Copy Text to Clipboard
 * @param {string} text - The referral code to copy
 * @param {HTMLElement} btn - The button that triggered the copy
 */
function copyToClipboard(text, btn) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // For mobile devices

    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showCopySuccess(btn);
        }
    } catch (err) {
        console.error('Oops, unable to copy', err);
    }

    document.body.removeChild(tempInput);
}

/**
 * Show Copy Success Message
 * @param {HTMLElement} btn - The container that triggered the copy
 */
function showCopySuccess(btn) {
    // 1. Specialized feedback for the High-End Cards (Dark, Light, Horizontal & Compact)
    if (btn && (btn.classList.contains('referral-card-dark') ||
        btn.classList.contains('referral-card-light') ||
        btn.classList.contains('referral-card-horizontal') ||
        btn.classList.contains('referral-card-compact'))) {
        const isLight = btn.classList.contains('referral-card-light');
        const originalBorder = btn.style.borderColor;
        btn.style.borderColor = '#34A853';
        btn.classList.add('is-copied');

        const hint = btn.querySelector('.card-hint');
        const originalHintText = hint.innerText;
        hint.innerText = 'copied to clipboard!';
        hint.style.color = '#34A853';

        setTimeout(() => {
            btn.style.borderColor = originalBorder;
            btn.classList.remove('is-copied');
            hint.innerText = originalHintText;
            hint.style.color = '';
        }, 2000);
        return; // Skip standard button feedback
    }

    // 2. Feedback for legacy/standard buttons
    if (btn) {
        const originalText = btn.innerHTML;
        const isHero = btn.classList.contains('copy-btn-hero');

        btn.innerHTML = '✓ Copied!';
        btn.style.backgroundColor = isHero ? '#34A853' : '#E8F0FE';
        btn.style.color = isHero ? 'white' : '#34A853';
        btn.style.borderColor = '#34A853';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
    }
}

/**
 * Switch Team Showcase Step
 * @param {number} index - Index of the step to activate
 */
function switchShowcase(index) {
    const steps = document.querySelectorAll('.showcase-step');
    const images = document.querySelectorAll('.showcase-img');

    steps.forEach((step, i) => {
        if (index === i) {
            step.classList.add('active');
            images[i].classList.add('active');
        } else {
            step.classList.remove('active');
            images[i].classList.remove('active');
        }
    });
}
