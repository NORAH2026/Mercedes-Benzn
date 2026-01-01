gsap.registerPlugin(ScrollTrigger);

// Header scroll animation
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                scrollTo: { y: target, offsetY: 100 },
                duration: 1.2,
                ease: 'power3.inOut'
            });
        }
    });
});

// Progress bar animation on scroll
window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    gsap.to('.loading-bar', {
        width: scrolled + '%',
        duration: 0.1,
        overwrite: 'auto'
    });
});

// Hero title fade in animation
function animateHeroText() {
    gsap.fromTo('.hero-title',
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.2 }
    );
}

// Animate subtitle and button
function animateHeroElements() {
    gsap.fromTo('.hero-subtitle',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.8 }
    );

    gsap.fromTo('.explore-btn',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 1.2 }
    );
}

// Section titles fade and slide animation
function splitTextAnimation() {
    const titles = document.querySelectorAll('.section-title');
    
    titles.forEach((title) => {
        gsap.fromTo(title,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: title,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

// Paragraph animation
function animateParagraphs() {
    const paragraphs = document.querySelectorAll('.text-content p');
    
    paragraphs.forEach((p) => {
        gsap.fromTo(p,
            { opacity: 0, y: 20 },
            {
                opacity: 0.85,
                y: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: p,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

// Image animation
function animateImages() {
    const images = document.querySelectorAll('.image-content');
    
    images.forEach((img) => {
        gsap.fromTo(img,
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1,
                scale: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: img,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
}

// Initialize all animations
window.addEventListener('load', () => {
    animateHeroText();
    animateHeroElements();
    splitTextAnimation();
    animateParagraphs();
    animateImages();
});