// --- Smooth Scrolling for Navigation ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Adjust scroll position for the fixed header
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
            
            window.scrollTo({
                top: offsetTop - headerHeight - 20, // 20px extra padding
                behavior: 'smooth'
            });

            // Close mobile menu if open (handles clicking a link while in hamburger view)
            if (document.body.classList.contains('mobile-menu-open')) {
                document.body.classList.remove('mobile-menu-open');
                document.querySelector('.nav-toggle').classList.remove('active');
                document.querySelector('.nav-links').classList.remove('active');
            }
        }
    });
});

// --- FAQ Accordion Functionality ---
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        
        question.classList.toggle('active');

        if (answer.classList.contains('active')) {
            answer.classList.remove('active');
            answer.style.maxHeight = null;
        } else {
            answer.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }

        // Close other open FAQs
        document.querySelectorAll('.faq-question.active').forEach(otherQuestion => {
            if (otherQuestion !== question) {
                otherQuestion.classList.remove('active');
                const otherAnswer = otherQuestion.nextElementSibling;
                otherAnswer.classList.remove('active');
                otherAnswer.style.maxHeight = null;
            }
        });
    });
});

// --- Fade-in on Scroll (Reveal) Animation ---
// This uses the Intersection Observer API for performance
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // When the element is intersecting (in view)
        if (entry.isIntersecting) {
            // Add the 'active' class to trigger the CSS transition
            entry.target.classList.add('active');
            // Stop observing once it's revealed
            observer.unobserve(entry.target);
        }
    });
}, {
    // Options for the Intersection Observer
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: "0px 0px -50px 0px" // Start observing 50px before the element enters the viewport
});

// Select all elements with the 'reveal' class
document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
});


// --- Hamburger Menu Toggle Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        // Add class to body to prevent scrolling when menu is open on mobile
        document.body.classList.toggle('mobile-menu-open'); 
    });

    // Close menu when a link is clicked (important for single-page sites)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('mobile-menu-open');
        });
    });
});