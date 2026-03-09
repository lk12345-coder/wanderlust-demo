/**
 * Wanderlust Dream Adventures - JavaScript
 * Interactive functionality for the tourism website
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive components
    initMobileNavigation();
    initSmoothScroll();
    initActiveNavLink();
    initHeaderScroll();
    initBookingModal();
    initFeedbackForm();
    initScrollReveal();
});

/**
 * Mobile Navigation Toggle
 * Handles the hamburger menu for mobile devices
 */
function initMobileNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!mobileToggle || !navMenu) return;

    // Toggle menu on button click
    mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * Smooth Scroll Navigation
 * Adds smooth scrolling behavior to anchor links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Active Navigation Link Highlighting
 * Updates the active nav link based on scroll position
 */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (sections.length === 0) return;

    function updateActiveLink() {
        const scrollPosition = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Update on scroll
    window.addEventListener('scroll', updateActiveLink);
    
    // Initial check
    updateActiveLink();
}

/**
 * Header Scroll Effect
 * Adds styling changes when page is scrolled
 */
function initHeaderScroll() {
    const header = document.getElementById('header');
    
    if (!header) return;

    let lastScrollTop = 0;
    const scrollThreshold = 100;

    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add/remove scrolled class based on scroll position
        if (scrollTop > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check
    handleScroll();
}

/**
 * Booking Modal Functionality
 * Handles opening/closing modal and form submission
 */
function initBookingModal() {
    const modal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const bookNowBtns = document.querySelectorAll('.book-now-btn');
    const bookingForm = document.getElementById('bookingForm');
    const tourPackageInput = document.getElementById('tourPackage');
    const paymentMethod = document.getElementById('paymentMethod');
    const cardDetails = document.getElementById('cardDetails');
    const cvvGroup = document.getElementById('cvvGroup');

    // Open modal when clicking Book Now buttons
    bookNowBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tourName = this.getAttribute('data-tour');
            const tourPrice = this.getAttribute('data-price');
            
            // Set the tour package info
            tourPackageInput.value = tourName + ' - ' + tourPrice;
            
            // Open modal
            modal.classList.add('active');
            document.body.classList.add('modal-open');
            
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('preferredDate').setAttribute('min', today);
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close modal when clicking overlay
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
        bookingForm.reset();
        // Reset card details visibility
        if (cardDetails) cardDetails.style.display = 'none';
        if (cvvGroup) cvvGroup.style.display = 'none';
    }

    // Payment method toggle
    if (paymentMethod) {
        paymentMethod.addEventListener('change', function() {
            const method = this.value;
            
            // Show/hide card details based on payment method
            if (method === 'visa' || method === 'mastercard' || method === 'paypal') {
                if (cardDetails) cardDetails.style.display = 'grid';
                if (cvvGroup) cvvGroup.style.display = 'block';
            } else {
                if (cardDetails) cardDetails.style.display = 'none';
                if (cvvGroup) cvvGroup.style.display = 'none';
            }
        });
    }

    // Handle booking form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Basic validation
            if (!data.name || !data.email || !data.phone || !data.numCustomers || !data.preferredDate) {
                showBookingMessage(this, 'Please fill in all required fields', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showBookingMessage(this, 'Please enter a valid email address', 'error');
                return;
            }

            // Phone validation
            const phoneRegex = /^\+?[\d\s-]{10,}$/;
            if (!phoneRegex.test(data.phone)) {
                showBookingMessage(this, 'Please enter a valid phone number', 'error');
                return;
            }

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.classList.add('loading');
            submitBtn.textContent = '';
            submitBtn.disabled = true;

            // Simulate booking submission
            setTimeout(() => {
                // Show success message
                showBookingMessage(this, 'Thank you, ' + data.name + '! Your booking for ' + data.tourPackage + ' has been submitted. We will contact you at ' + data.email + ' or ' + data.phone + ' to confirm your reservation.', 'success');
                
                // Reset form
                bookingForm.reset();
                
                // Reset button
                submitBtn.classList.remove('loading');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Close modal after success
                setTimeout(() => {
                    closeModal();
                }, 3000);
            }, 2000);
        });
    }

    function showBookingMessage(form, message, type) {
        // Remove existing message if any
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message form-message-' + type;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            font-weight: 500;
            ${type === 'success' 
                ? 'background-color: #D1FAE5; color: #065F46; border: 1px solid #10B981;' 
                : 'background-color: #FEE2E2; color: #991B1B; border: 1px solid #EF4444;'}
        `;

        // Insert message at the top of the form
        form.insertBefore(messageDiv, form.firstChild);

        // Auto-remove message after 6 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 6000);
    }
}

/**
 * Feedback Form Handling
 * Manages feedback form submission
 */
function initFeedbackForm() {
    const feedbackForm = document.getElementById('feedbackForm');

    if (!feedbackForm) return;

    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        const rating = formData.get('rating');

        // Basic validation
        if (!data.name || !data.email || !data.message) {
            showFeedbackMessage(this, 'Please fill in all required fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFeedbackMessage(this, 'Please enter a valid email address', 'error');
            return;
        }

        // Check if rating is selected
        if (!rating) {
            showFeedbackMessage(this, 'Please select a rating', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.classList.add('loading');
        submitBtn.textContent = '';
        submitBtn.disabled = true;

        // Simulate feedback submission
        setTimeout(() => {
            // Show success message
            const stars = '★'.repeat(parseInt(rating));
            showFeedbackMessage(this, 'Thank you, ' + data.name + '! Your feedback (' + stars + ') has been submitted. We appreciate your input and will use it to improve our services.', 'success');
            
            // Reset form
            feedbackForm.reset();
            
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    function showFeedbackMessage(form, message, type) {
        // Remove existing message if any
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message form-message-' + type;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            font-weight: 500;
            ${type === 'success' 
                ? 'background-color: #D1FAE5; color: #065F46; border: 1px solid #10B981;' 
                : 'background-color: #FEE2E2; color: #991B1B; border: 1px solid #EF4444;'}
        `;

        // Insert message at the top of the form
        form.insertBefore(messageDiv, form.firstChild);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

/**
 * Scroll Reveal Animation
 * Adds smooth fade-in animations on scroll
 */
function initScrollReveal() {
    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
        return;
    }

    // Elements to animate
    const revealElements = document.querySelectorAll(
        '.tour-card, .testimonial-card, .about-image, .about-content, .contact-info, .contact-form-wrapper'
    );

    if (revealElements.length === 0) return;

    // Set initial styles
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Create observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Unobserve after revealing
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements with staggered delay
    revealElements.forEach((el, index) => {
        el.style.transitionDelay = (index * 0.1) + 's';
        revealObserver.observe(el);
    });
}

/**
 * Utility: Debounce function
 * Limits function execution rate
 */
function debounce(func, wait, immediate) {
    wait = wait || 10;
    immediate = immediate || true;
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

/**
 * Utility: Throttle function
 * Limits function execution to once per interval
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
