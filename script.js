// DOM Elements
const searchForm = document.getElementById('searchForm');
const faqItems = document.querySelectorAll('.faq-item');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const modelsSection = document.querySelector('.models-section');
let isLoggedIn = false;
let userLocation = '';

// Form submission handler
searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    
    if (name && address) {
        // Set login status and user location
        isLoggedIn = true;
        userLocation = address;
        
        // Show studio notification
        showStudioNotification();
        
        // Scroll to models section
        setTimeout(() => {
            modelsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 500);
    }
});

// Show studio notification
function showStudioNotification() {
    // Generate random distance between 5-10 km
    const distance = Math.floor(Math.random() * 6) + 5;
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'studio-notification';
    notification.innerHTML = `
        <div class="container">
            <div class="notification-content">
                <span class="notification-icon">📍</span>
                <span class="notification-text">Encontramos um estúdio parceiro a ${distance} km de você!</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
            </div>
        </div>
    `;
    
    // Insert after hero section
    const heroSection = document.querySelector('.hero');
    heroSection.insertAdjacentElement('afterend', notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);
}

// Check login status before allowing model profile access
function checkLoginStatus(modelName) {
    if (!isLoggedIn) {
        alert('Por favor, preencha seus dados no formulário acima para acessar os perfis das modelos.');
        document.getElementById('name').focus();
        return false;
    }
    return true;
}

// Update model buttons to check login
document.addEventListener('DOMContentLoaded', function() {
    const modelButtons = document.querySelectorAll('.model-btn');
    modelButtons.forEach(button => {
        const originalOnclick = button.getAttribute('onclick');
        button.removeAttribute('onclick');
        
        button.addEventListener('click', function() {
            if (checkLoginStatus()) {
                // Extract model name from original onclick
                if (originalOnclick.includes('luna')) {
                    window.open('perfil-luna.html', '_blank');
                } else if (originalOnclick.includes('maya')) {
                    window.open('perfil-maya.html', '_blank');
                } else if (originalOnclick.includes('iris')) {
                    window.open('perfil-iris.html', '_blank');
                } else if (originalOnclick.includes('helena')) {
                    window.open('perfil-helena.html', '_blank');
                }
            }
        });
    });
});

// FAQ functionality
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Mobile menu toggle
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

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

// Header scroll effect
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        header.style.background = 'rgba(11, 11, 15, 0.95)';
    } else {
        header.style.background = 'rgba(11, 11, 15, 0.9)';
    }
    
    lastScrollY = currentScrollY;
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.model-card, .step, .offer-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        navMenu.classList.remove('active');
        
        // Close any open FAQ items
        faqItems.forEach(item => {
            item.classList.remove('active');
        });
    }
});

// Form validation and enhancement
const inputs = document.querySelectorAll('input[required]');
inputs.forEach(input => {
    input.addEventListener('blur', validateInput);
    input.addEventListener('input', clearError);
});

function validateInput(e) {
    const input = e.target;
    const value = input.value.trim();
    
    if (!value) {
        showInputError(input, 'Este campo é obrigatório');
    } else {
        clearInputError(input);
    }
}

function clearError(e) {
    clearInputError(e.target);
}

function showInputError(input, message) {
    clearInputError(input);
    
    input.style.borderColor = '#ef4444';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'input-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.5rem';
    
    input.parentNode.appendChild(errorDiv);
}

function clearInputError(input) {
    input.style.borderColor = '';
    const existingError = input.parentNode.querySelector('.input-error');
    if (existingError) {
        existingError.remove();
    }
}

// Lazy loading for images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// Analytics tracking (placeholder)
function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', { category, action, label });
}

// Track form submissions
searchForm.addEventListener('submit', () => {
    trackEvent('Form', 'Submit', 'Search Form');
});

// Track button clicks
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        trackEvent('Button', 'Click', e.target.textContent);
    });
});