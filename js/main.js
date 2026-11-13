// Mobile navigation toggle
const navToggle = document.querySelector('.masthead-toggle');
const navMenu = document.querySelector('.masthead-links');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('is-active');
    navToggle.classList.toggle('is-active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.masthead-links a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('is-active');
        navToggle.classList.remove('is-active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.masthead-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('is-active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('is-active');
        }
    });
});
