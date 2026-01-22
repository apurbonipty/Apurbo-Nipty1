// DOM Elements
const preloader = document.getElementById('preloader');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const progressIndicator = document.getElementById('progressIndicator');
const progressBar = document.querySelector('.progress-bar');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
const skillsGrid = document.querySelector('.skills-grid');
const languageBadges = document.querySelector('.language-badges');
const typingText = document.getElementById('typingText');
const animatedRole = document.getElementById('animatedRole');

// Skills Data
const skills = [
    { icon: 'fas fa-comments', title: 'Telegram, Discord & X Community Management', desc: 'Expert in managing major social platforms' },
    { icon: 'fas fa-calendar-alt', title: 'Content Scheduling & Posting', desc: 'Strategic content planning and execution' },
    { icon: 'fas fa-user-friends', title: 'User Engagement & Support', desc: 'Building active and supportive communities' },
    { icon: 'fas fa-robot', title: 'Anti-Spam Bots & Automation', desc: 'Automated systems for community safety' },
    { icon: 'fas fa-chart-line', title: 'Social Media Growth Strategy', desc: 'Data-driven growth techniques' },
    { icon: 'fas fa-users-cog', title: 'Team Collaboration', desc: 'Effective team management and coordination' },
    { icon: 'fas fa-lightbulb', title: 'Problem Solving & Conflict Handling', desc: 'Quick resolution of community issues' },
    { icon: 'fas fa-paint-brush', title: 'Basic Graphic Design (Canva)', desc: 'Creating engaging visual content' }
];

// Languages Data
const languages = [
    { flag: '🇧🇩', name: 'Bengali', level: 'Native / Bilingual' },
    { flag: '🇺🇸', name: 'English', level: 'Fluent' },
    { flag: '🇮🇳', name: 'Hindi', level: 'Fluent' }
];

// Preloader
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Theme Toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
}

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
    
    // Progress indicator
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Navigation
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Cursor Effects
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    });

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .skill-card, .contact-card, .language-badge');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.backgroundColor = 'var(--accent-primary)';
            cursorFollower.style.width = '60px';
            cursorFollower.style.height = '60px';
            cursorFollower.style.borderColor = 'var(--accent-primary)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            cursor.style.backgroundColor = 'var(--accent-primary)';
            cursorFollower.style.width = '40px';
            cursorFollower.style.height = '40px';
            cursorFollower.style.borderColor = 'var(--accent-secondary)';
        });
    });
} else {
    cursor.style.display = 'none';
    cursorFollower.style.display = 'none';
}

// Populate Skills Section
skills.forEach(skill => {
    const skillCard = document.createElement('div');
    skillCard.className = 'skill-card reveal';
    skillCard.innerHTML = `
        <div class="skill-icon">
            <i class="${skill.icon}"></i>
        </div>
        <h3>${skill.title}</h3>
        <p>${skill.desc}</p>
    `;
    skillsGrid.appendChild(skillCard);
});

// Populate Languages Section
languages.forEach(lang => {
    const badge = document.createElement('div');
    badge.className = 'language-badge reveal';
    badge.innerHTML = `
        <div class="flag">${lang.flag}</div>
        <div class="name">${lang.name}</div>
        <div class="level">${lang.level}</div>
    `;
    languageBadges.appendChild(badge);
});

// Animated Typing Effect
let roleTexts = ['Community Manager', 'Digital Strategist', 'Community Builder'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
    const currentText = roleTexts[roleIndex];
    
    if (isDeleting) {
        animatedRole.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        animatedRole.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roleTexts.length;
        setTimeout(typeRole, 500);
    } else {
        setTimeout(typeRole, isDeleting ? 50 : 100);
    }
}

// Start typing animation after page load
setTimeout(typeRole, 1000);

// Animate Stats Counter
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 16);
    });
};

// Start stats animation when section is visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('.about');
observer.observe(aboutSection);

// Contact Form Validation
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    const submitBtn = document.querySelector('.submit-btn');
    
    let isValid = true;
    
    // Reset errors
    [name, email, subject, message].forEach(input => {
        input.style.borderBottomColor = '';
    });
    
    // Validate name
    if (!name.value.trim()) {
        name.style.borderBottomColor = '#ff4757';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.style.borderBottomColor = '#ff4757';
        isValid = false;
    }
    
    // Validate subject
    if (!subject.value.trim()) {
        subject.style.borderBottomColor = '#ff4757';
        isValid = false;
    }
    
    // Validate message
    if (!message.value.trim()) {
        message.style.borderBottomColor = '#ff4757';
        isValid = false;
    }
    
    if (isValid) {
        // Show success animation
        submitBtn.innerHTML = '<i class="fas fa-check"></i><span>Message Sent!</span>';
        submitBtn.style.background = '#2ed573';
        
        // Reset form
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            submitBtn.style.background = '';
        }, 2000);
        
        // In a real application, you would send the form data to a server here
        console.log({
            name: name.value,
            email: email.value,
            subject: subject.value,
            message: message.value
        });
    }
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.add('active');
        } else {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.remove('active');
        }
    });
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Initialize all animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add reveal class to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
    });
    
    // Initialize scroll reveal
    revealOnScroll();
});