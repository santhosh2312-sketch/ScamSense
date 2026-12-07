// ==========================================
// ScamSense - Navigation Module
// ==========================================

// Section IDs in order
const sectionIds = [
    'home',
    'simulator',
    'analyzer',
    'challenge',
    'quiz',
    'library',
    'guide',
    'about'
];

// Current section tracking
let currentSection = 'home';

// Initialize navigation
function initNavigation() {
    // Set up section navigation
    setupSectionNavigation();

    // Set up hash navigation
    setupHashNavigation();

    // Highlight current section on load
    highlightCurrentSection();
}

// Set up navigation between sections
function setupSectionNavigation() {
    // Home button clicks
    const homeLink = document.querySelector('a[href="#home"]');
    if (homeLink) {
        homeLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('home');
        });
    }

    // Scam Simulator
    const simulatorLink = document.querySelector('a[href="#simulator"]');
    if (simulatorLink) {
        simulatorLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('simulator');
        });
    }

    // Message Analyzer
    const analyzerLink = document.querySelector('a[href="#analyzer"]');
    if (analyzerLink) {
        analyzerLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('analyzer');
        });
    }

    // Spot the Scam
    const challengeLink = document.querySelector('a[href="#challenge"]');
    if (challengeLink) {
        challengeLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('challenge');
        });
    }

    // Quiz
    const quizLink = document.querySelector('a[href="#quiz"]');
    if (quizLink) {
        quizLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('quiz');
        });
    }

    // Awareness Library
    const libraryLink = document.querySelector('a[href="#library"]');
    if (libraryLink) {
        libraryLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('library');
        });
    }

    // Safety Guide
    const guideLink = document.querySelector('a[href="#guide"]');
    if (guideLink) {
        guideLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('guide');
        });
    }

    // About
    const aboutLink = document.querySelector('a[href="#about"]');
    if (aboutLink) {
        aboutLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('about');
        });
    }
}

// Navigate to a specific section
function navigateToSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update navigation links
    currentSection = sectionId;
    updateNavLinks(sectionId);

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Update navigation link active states
function updateNavLinks(activeId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + activeId) {
            link.classList.add('active');
        }
    });
}

// Highlight current section based on hash or default
function highlightCurrentSection() {
    // Check if there's a hash in the URL
    const hash = window.location.hash;
    if (hash && hash.startsWith('#')) {
        const sectionId = hash.substring(1);
        navigateToSection(sectionId);
    } else {
        // Default to home
        navigateToSection('home');
    }
}

// Set up hash navigation for direct links
function setupHashNavigation() {
    // Listen for hash changes
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#')) {
            const sectionId = hash.substring(1);
            navigateToSection(sectionId);
        }
    });
}

// Smooth scroll for internal links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const navbarHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Export functions for global use
window.ScamSense = {
    navigateToSection,
    currentSection,
    initNavigation
};