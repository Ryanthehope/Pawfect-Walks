// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove('active');
            }
        });
    });
    
    // Update copyright year
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});

// Handle Contact Form Submission
async function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Get form data
    const formData = {
        name: form.name.value,
        email: form.email.value,
        phone: form.phone.value,
        petName: form.petName.value,
        petBreed: form.petBreed.value,
        service: form.service.value,
        message: form.message.value,
        timestamp: new Date().toISOString()
    };
    
    try {
        // Option 1: Formspree integration
        const FORMSPREE_ID = 'YOUR_FORMSPREE_ID'; // Replace with actual Formspree form ID
        
        if (FORMSPREE_ID === 'YOUR_FORMSPREE_ID') {
            // Demo mode - just show success without actually sending
            console.log('Form data:', formData);
            showSuccessMessage(form);
        } else {
            // Send to Formspree
            const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            if (!response.ok) {
                throw new Error('Failed to send meet & greet request');
            }
            
            showSuccessMessage(form);
        }
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showErrorMessage(form, 'Something went wrong. Please call us at 07123 456 789 or try again later.');
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
}

// Show success message
function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 2rem; border-radius: 20px; text-align: center; margin-bottom: 2rem; box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🐾</div>
            <strong style="font-size: 1.5rem; display: block; margin-bottom: 0.5rem;">Woof! Message Received!</strong>
            <p style="margin: 0; font-size: 1.1rem; opacity: 0.95;">Thank you! We'll contact you within 2 hours to arrange a free meet & greet with ${form.petName.value || 'your pet'}. We can't wait to meet them! 🐶</p>
        </div>
    `;
    
    form.parentNode.insertBefore(successDiv, form);
    form.reset();
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        successDiv.remove();
    }, 12000);
}

// Show error message
function showErrorMessage(form, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.innerHTML = `
        <div style="background-color: #ef4444; color: white; padding: 1.5rem; border-radius: 15px; text-align: center; margin-bottom: 2rem;">
            <strong style="font-size: 1.2rem;">Oops!</strong><br>
            <p style="margin-top: 0.5rem; margin-bottom: 0;">${message}</p>
        </div>
    `;
    
    form.parentNode.insertBefore(errorDiv, form);
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        errorDiv.remove();
    }, 8000);
}

// Phone number validation (UK mobile)
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const phone = this.value.replace(/\s/g, '');
            const ukMobileRegex = /^(\+44|0)?7\d{9}$/;
            
            if (phone && !ukMobileRegex.test(phone)) {
                this.setCustomValidity('Please enter a valid UK mobile number (e.g., 07XXX XXXXXX)');
            } else {
                this.setCustomValidity('');
            }
        });
    }
});

// Pet name validation (capitalize first letter for nice display)
document.addEventListener('DOMContentLoaded', function() {
    const petNameInput = document.getElementById('petName');
    if (petNameInput) {
        petNameInput.addEventListener('blur', function() {
            if (this.value) {
                this.value = this.value.charAt(0).toUpperCase() + this.value.slice(1).toLowerCase();
            }
        });
    }
});

// Add fun paw print cursor trail (optional enhancement)
function addPawPrintTrail() {
    let pawPrints = [];
    const maxPaws = 10;
    
    document.addEventListener('mousemove', function(e) {
        // Only add paw prints occasionally
        if (Math.random() > 0.95) {
            const paw = document.createElement('div');
            paw.textContent = '🐾';
            paw.style.position = 'fixed';
            paw.style.left = e.clientX + 'px';
            paw.style.top = e.clientY + 'px';
            paw.style.fontSize = '1.5rem';
            paw.style.pointerEvents = 'none';
            paw.style.zIndex = '9999';
            paw.style.transition = 'opacity 1s ease, transform 1s ease';
            paw.style.opacity = '0.6';
            
            document.body.appendChild(paw);
            pawPrints.push(paw);
            
            // Fade out and remove
            setTimeout(() => {
                paw.style.opacity = '0';
                paw.style.transform = 'scale(0.5)';
            }, 100);
            
            setTimeout(() => {
                paw.remove();
                pawPrints = pawPrints.filter(p => p !== paw);
            }, 1100);
            
            // Limit number of paw prints
            if (pawPrints.length > maxPaws) {
                const oldestPaw = pawPrints.shift();
                oldestPaw.remove();
            }
        }
    });
}

// Uncomment to enable fun paw print trail effect
// document.addEventListener('DOMContentLoaded', addPawPrintTrail);

// Service card click tracking (for analytics)
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3').textContent;
            console.log('Service clicked:', serviceName);
            // Add analytics tracking here if needed
            // Example: gtag('event', 'service_click', { service_name: serviceName });
        });
    });
});
