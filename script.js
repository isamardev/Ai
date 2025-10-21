// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animated text rotation in hero - FAST
const animatedWords = document.querySelectorAll('.animated-text .word');
let currentWord = 0;

function rotateWords() {
    animatedWords.forEach((word, index) => {
        word.classList.remove('active');
        if (index === currentWord) {
            word.classList.add('active');
        }
    });
    currentWord = (currentWord + 1) % animatedWords.length;
}

// Initialize first word and rotate faster
if (animatedWords.length > 0) {
    animatedWords[0].classList.add('active');
    setInterval(rotateWords, 2000); // Changed from 3000 to 2000ms (faster)
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Fast fade-in animations on scroll - no delays
const observerOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Observe all cards and sections with fast animation
const observeElements = document.querySelectorAll('.stat-card, .testimonial-card, .service-card, .pricing-card, .blog-card, .calendar-item');
observeElements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    observer.observe(el);
});

// Fast image loading - show immediately
const images = document.querySelectorAll('img');
images.forEach(img => {
    // Show images immediately when loaded
    if (img.complete) {
        img.style.opacity = '1';
    } else {
        img.style.opacity = '0';
        img.addEventListener('load', function() {
            this.style.transition = 'opacity 0.2s ease';
            this.style.opacity = '1';
        });
    }
});

// Carousel functionality
const carouselTrack = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

if (carouselTrack && prevBtn && nextBtn) {
    // Clone cards for infinite scroll effect
    const carouselCards = document.querySelectorAll('.carousel-card');
    carouselCards.forEach(card => {
        const clone = card.cloneNode(true);
        carouselTrack.appendChild(clone);
    });
    
    let isPaused = false;
    
    carouselTrack.addEventListener('mouseenter', () => {
        isPaused = true;
        carouselTrack.style.animationPlayState = 'paused';
    });
    
    carouselTrack.addEventListener('mouseleave', () => {
        isPaused = false;
        carouselTrack.style.animationPlayState = 'running';
    });
    
    // Manual controls
    let currentPosition = 0;
    const cardWidth = 300 + 32; // card width + gap
    
    nextBtn.addEventListener('click', () => {
        currentPosition -= cardWidth;
        carouselTrack.style.transition = 'transform 0.5s ease';
        carouselTrack.style.transform = `translateX(${currentPosition}px)`;
        
        // Reset position when reaching the end
        if (Math.abs(currentPosition) >= cardWidth * carouselCards.length) {
            setTimeout(() => {
                carouselTrack.style.transition = 'none';
                currentPosition = 0;
                carouselTrack.style.transform = `translateX(0)`;
            }, 500);
        }
    });
    
    prevBtn.addEventListener('click', () => {
        if (currentPosition === 0) {
            carouselTrack.style.transition = 'none';
            currentPosition = -cardWidth * carouselCards.length;
            carouselTrack.style.transform = `translateX(${currentPosition}px)`;
            setTimeout(() => {
                carouselTrack.style.transition = 'transform 0.5s ease';
                currentPosition += cardWidth;
                carouselTrack.style.transform = `translateX(${currentPosition}px)`;
            }, 50);
        } else {
            currentPosition += cardWidth;
            carouselTrack.style.transition = 'transform 0.5s ease';
            carouselTrack.style.transform = `translateX(${currentPosition}px)`;
        }
    });
}

// Add hover effect to buttons
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Removed parallax for better performance - floating animation is enough

// Simplified pricing card interaction for speed
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Simple hover effect - no dimming others for speed
        this.style.borderColor = 'var(--primary-color)';
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.borderColor = 'var(--border-color)';
        }
    });
});

// Fast counter animation for stats - no delays
function animateCounter(element, target, duration = 800) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observe stat numbers with faster animation
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const text = entry.target.textContent;
            const numbers = text.match(/\d+\.?\d*/);
            if (numbers) {
                const value = parseFloat(numbers[0]);
                // Only animate if not already animated
                if (!entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    const suffix = text.replace(numbers[0], '');
                    animateCounter(entry.target, value, 800);
                    setTimeout(() => {
                        entry.target.textContent = text;
                    }, 800);
                }
            }
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

statNumbers.forEach(stat => statObserver.observe(stat));

// Add click handlers to CTA buttons
const ctaButtons = document.querySelectorAll('.btn-primary');
ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Simulate booking action
        alert('Thank you for your interest! This would typically open a booking calendar.');
    });
});

// Simple fast service card hover - no tilt for speed
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Blog card hover effect
const blogCards = document.querySelectorAll('.blog-card');
blogCards.forEach(card => {
    card.addEventListener('click', () => {
        alert('This would navigate to the full blog post.');
    });
});

// Fast page load - no delay
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Simple badge animation - faster
const availabilityBadges = document.querySelectorAll('.availability-badge');
availabilityBadges.forEach(badge => {
    badge.style.animation = 'pulse 2s ease infinite';
});

// Add pulse animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
`;
document.head.appendChild(style);

// Removed testimonial stagger delays for speed - now instant

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        nextBtn?.click();
    } else if (e.key === 'ArrowLeft') {
        prevBtn?.click();
    }
});

// Track scroll progress
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #0066ff, #00ff88);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

console.log('Wizards of Marketing - Website Loaded Successfully! 🎉');

