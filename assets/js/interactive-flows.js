/**
 * DOJJJO Interactive Flows JavaScript
 * Conversion-optimized user journey implementation
 */

// Global state management
window.DOJJJO = {
    state: {
        currentEmailStep: 1,
        emailCaptured: false,
        assessmentStarted: false,
        conversionVariant: 'control', // A/B testing
        userStartTime: Date.now(),
        sessionId: generateSessionId()
    },
    
    analytics: {
        events: [],
        trackEvent: function(event, properties = {}) {
            const eventData = {
                event,
                properties: {
                    ...properties,
                    timestamp: Date.now(),
                    sessionId: this.sessionId,
                    variant: window.DOJJJO.state.conversionVariant,
                    timeOnPage: Date.now() - window.DOJJJO.state.userStartTime
                }
            };
            
            this.events.push(eventData);
            console.log('📊 DOJJJO Event:', eventData);
            
            // Send to analytics (GTM, GA4, etc.)
            if (typeof gtag !== 'undefined') {
                gtag('event', event, eventData.properties);
            }
            
            // Send to conversion tracking
            if (window.dojjjoAnalytics) {
                window.dojjjoAnalytics.trackEvent(event, eventData.properties);
            }
        }
    }
};

/**
 * Utility Functions
 */
function generateSessionId() {
    return 'dojjjo_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Email Capture Modal Functions
 */
function triggerEmailCapture() {
    // Track CTA click
    window.DOJJJO.analytics.trackEvent('cta_clicked', {
        cta_location: 'hero',
        cta_text: 'GET BRUTAL FRAMEWORK'
    });
    
    // Show modal
    const modal = document.getElementById('emailModal');
    modal.classList.add('active');
    
    // Focus on email input
    setTimeout(() => {
        const emailInput = document.getElementById('emailInput');
        if (emailInput) {
            emailInput.focus();
        }
    }, 300);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Track modal view
    window.DOJJJO.analytics.trackEvent('email_modal_viewed', {
        trigger_source: 'cta_click'
    });
}

function closeEmailModal() {
    const modal = document.getElementById('emailModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'unset';
    
    // Track modal close
    window.DOJJJO.analytics.trackEvent('email_modal_closed', {
        method: 'close_button'
    });
}

function submitEmailForm(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('emailInput');
    const email = emailInput.value.trim();
    const validation = document.getElementById('emailValidation');
    
    // Clear previous validation
    validation.textContent = '';
    validation.className = 'input-validation';
    
    // Validate email
    if (!email) {
        validation.textContent = 'Email is required';
        validation.className = 'input-validation error';
        return;
    }
    
    if (!validateEmail(email)) {
        validation.textContent = 'Please enter a valid email address';
        validation.className = 'input-validation error';
        return;
    }
    
    // Show success validation
    validation.textContent = '✓ Valid email';
    validation.className = 'input-validation success';
    
    // Disable form during submission
    const submitBtn = event.target.querySelector('button[type=\"submit\"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'PROCESSING...';
    
    // Track email submission
    window.DOJJJO.analytics.trackEvent('email_submitted', {
        email: email,
        form_location: 'email_modal'
    });
    
    // Simulate API call
    setTimeout(() => {
        // Update state
        window.DOJJJO.state.emailCaptured = true;
        
        // Close email modal
        closeEmailModal();
        
        // Show success modal
        showSuccessModal();
        
        // Track conversion
        window.DOJJJO.analytics.trackEvent('conversion_completed', {
            conversion_type: 'email_capture',
            email: email,
            time_to_convert: Date.now() - window.DOJJJO.state.userStartTime
        });
        
        // Re-enable form
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
    }, 1500); // Simulate processing time
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Track success modal view
    window.DOJJJO.analytics.trackEvent('success_modal_viewed');
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'unset';
    
    // Track success modal close
    window.DOJJJO.analytics.trackEvent('success_modal_closed');
}

function accessAssessmentTool() {
    closeSuccessModal();
    
    // Scroll to assessment section
    const assessmentSection = document.getElementById('assessment');
    assessmentSection.scrollIntoView({ behavior: 'smooth' });
    
    // Track assessment access
    window.DOJJJO.analytics.trackEvent('assessment_accessed', {
        access_method: 'success_modal'
    });
    
    // Start assessment
    setTimeout(() => {
        startAssessment();
    }, 1000);
}

/**
 * Email Timeline Functions
 */
function navigateTimeline(direction) {
    const currentStep = window.DOJJJO.state.currentEmailStep;
    const totalSteps = 5;
    
    let newStep = currentStep + direction;
    if (newStep < 1) newStep = 1;
    if (newStep > totalSteps) newStep = totalSteps;
    
    if (newStep !== currentStep) {
        updateEmailStep(newStep);
        
        // Track navigation
        window.DOJJJO.analytics.trackEvent('email_timeline_navigation', {
            from_step: currentStep,
            to_step: newStep,
            direction: direction > 0 ? 'forward' : 'backward'
        });
    }
}

function updateEmailStep(stepNumber) {
    window.DOJJJO.state.currentEmailStep = stepNumber;
    
    // Update progress bar
    const progressFill = document.getElementById('timelineProgress');
    const progressPercent = (stepNumber / 5) * 100;
    progressFill.style.width = progressPercent + '%';
    
    // Update step active states
    const steps = document.querySelectorAll('.email-step');
    steps.forEach((step, index) => {
        if (index + 1 === stepNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update navigation buttons
    const prevBtn = document.getElementById('timelinePrev');
    const nextBtn = document.getElementById('timelineNext');
    
    prevBtn.disabled = stepNumber === 1;
    nextBtn.disabled = stepNumber === 5;
    
    // Animate step change
    steps[stepNumber - 1].style.transform = 'scale(1.05)';
    setTimeout(() => {
        steps[stepNumber - 1].style.transform = 'scale(1)';
    }, 200);
}

function showEmailPreview(dayNumber) {
    const modal = document.getElementById('emailPreviewModal');
    const content = document.getElementById('emailPreviewContent');
    
    // Email content data
    const emailContent = {
        1: {
            subject: 'Your brutal business audit starts NOW',
            content: `
                <div class="email-preview">
                    <h3>🔥 Welcome to the DOJJJO Methodology</h3>
                    <p><strong>BRUTAL TRUTH:</strong> Most entrepreneurs waste 6+ months building shit nobody wants.</p>
                    <p>Over the next 5 days, you'll learn the exact systematic approach that's generated $100k+ for 1,247 entrepreneurs who stopped guessing and started validating.</p>
                    <div class="email-cta">
                        <button class="btn-brutal-primary">PREPARE FOR AUDIT ⚡</button>
                    </div>
                    <p><em>Tomorrow: Foundation Building Framework</em></p>
                </div>
            `
        },
        2: {
            subject: 'Brutal truth about your business foundation',
            content: `
                <div class="email-preview">
                    <h3>🏗️ Foundation Building Day</h3>
                    <p><strong>BRUTAL QUESTION:</strong> Can you explain your business model in 30 seconds without using buzzwords?</p>
                    <p>Today's framework will force you to crystallize your foundation or admit you don't have one yet.</p>
                    <div class="email-cta">
                        <button class="btn-brutal-primary">ACCESS FOUNDATION FRAMEWORK 📊</button>
                    </div>
                    <p><em>Tomorrow: Customer Research That Actually Works</em></p>
                </div>
            `
        },
        3: {
            subject: 'Stop guessing what customers want',
            content: `
                <div class="email-preview">
                    <h3>🎯 Customer Research Day</h3>
                    <p><strong>BRUTAL TRUTH:</strong> Your assumptions about customers are probably wrong.</p>
                    <p>Stop building based on what you think they want. Start building based on what they actually pay for.</p>
                    <div class="email-cta">
                        <button class="btn-brutal-primary">DOWNLOAD RESEARCH TEMPLATES 🎯</button>
                    </div>
                    <p><em>Tomorrow: MVP Definition Framework</em></p>
                </div>
            `
        },
        4: {
            subject: 'Build what matters, ignore the rest',
            content: `
                <div class="email-preview">
                    <h3>🚀 MVP Definition Day</h3>
                    <p><strong>BRUTAL REALITY:</strong> Your MVP probably has too many features.</p>
                    <p>Learn to identify the ONE thing that customers will actually pay for, then build only that.</p>
                    <div class="email-cta">
                        <button class="btn-brutal-primary">DEFINE YOUR MVP 🚀</button>
                    </div>
                    <p><em>Tomorrow: Launch Strategy Framework</em></p>
                </div>
            `
        },
        5: {
            subject: 'Launch like you mean it',
            content: `
                <div class="email-preview">
                    <h3>⚡ Launch Strategy Day</h3>
                    <p><strong>BRUTAL EXECUTION:</strong> Most founders launch quietly and wonder why nobody cares.</p>
                    <p>Today you'll create a launch strategy that demands attention and drives revenue from day one.</p>
                    <div class="email-cta">
                        <button class="btn-brutal-primary">LAUNCH YOUR SYSTEM ⚡</button>
                    </div>
                    <p><em>Your transformation is complete. Time to execute.</em></p>
                </div>
            `
        }
    };
    
    content.innerHTML = emailContent[dayNumber].content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Track email preview
    window.DOJJJO.analytics.trackEvent('email_preview_viewed', {
        email_day: dayNumber,
        email_subject: emailContent[dayNumber].subject
    });
}

function closeEmailPreview() {
    const modal = document.getElementById('emailPreviewModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'unset';
    
    // Track email preview close
    window.DOJJJO.analytics.trackEvent('email_preview_closed');
}

/**
 * Assessment Tool Functions
 */
function startAssessment() {
    window.DOJJJO.state.assessmentStarted = true;
    
    // Track assessment start
    window.DOJJJO.analytics.trackEvent('assessment_started', {
        entry_method: 'preview_interaction'
    });
    
    // Simulate assessment interaction
    const assessmentSection = document.querySelector('.assessment-preview');
    assessmentSection.style.border = '4px solid var(--brutal-success)';
    assessmentSection.style.backgroundColor = 'rgba(16, 185, 129, 0.05)';
    
    // Show assessment feedback
    setTimeout(() => {
        alert('🎯 Assessment Tool Demo\n\nThis is a preview of the interactive assessment. Complete email capture to access the full tool with personalized analysis and recommendations.');
        
        // Reset styling
        assessmentSection.style.border = '';
        assessmentSection.style.backgroundColor = '';
        
        // Encourage email capture if not done
        if (!window.DOJJJO.state.emailCaptured) {
            setTimeout(() => {
                triggerEmailCapture();
            }, 1000);
        }
    }, 2000);
}

/**
 * Live Activity Feed
 */
function initializeLiveActivity() {
    const activities = [
        { name: 'Sarah Chen', location: 'San Francisco, CA', action: 'downloaded framework', value: '$15k' },
        { name: 'Marcus Rodriguez', location: 'Austin, TX', action: 'completed assessment', value: '$23k' },
        { name: 'Emily Johnson', location: 'New York, NY', action: 'joined program', value: '$31k' },
        { name: 'David Kim', location: 'Seattle, WA', action: 'implemented methodology', value: '$47k' },
        { name: 'Lisa Thompson', location: 'Denver, CO', action: 'launched product', value: '$62k' }
    ];
    
    let currentIndex = 0;
    const container = document.getElementById('liveActivity');
    
    function showNextActivity() {
        const activity = activities[currentIndex];
        const activityEl = document.createElement('div');
        activityEl.className = 'activity-item';
        activityEl.innerHTML = `
            <strong>${activity.name}</strong> from ${activity.location} just ${activity.action}
            ${activity.value ? `<span style="color: var(--brutal-success); font-weight: bold;">(+${activity.value})</span>` : ''}
        `;
        
        container.appendChild(activityEl);
        
        // Remove old activities (keep max 3)
        if (container.children.length > 3) {
            container.removeChild(container.firstChild);
        }
        
        currentIndex = (currentIndex + 1) % activities.length;
        
        // Track activity view
        window.DOJJJO.analytics.trackEvent('social_proof_viewed', {
            proof_type: 'live_activity',
            user_name: activity.name,
            user_location: activity.location,
            action: activity.action
        });
    }
    
    // Show first activity after 3 seconds
    setTimeout(showNextActivity, 3000);
    
    // Show new activity every 8 seconds
    setInterval(showNextActivity, 8000);
}

/**
 * Urgency Timer
 */
function initializeUrgencyTimer() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;
    
    // Set timer for 15 minutes (demo purposes)
    let timeLeft = 15 * 60; // 15 minutes in seconds
    
    function updateTimer() {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;
        
        const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        countdownEl.textContent = display;
        
        if (timeLeft <= 0) {
            countdownEl.textContent = 'EXPIRED';
            countdownEl.parentElement.style.backgroundColor = 'var(--brutal-error)';
            
            // Track timer expiration
            window.DOJJJO.analytics.trackEvent('urgency_timer_expired');
            return;
        }
        
        // Increase urgency as time runs out
        if (timeLeft <= 300) { // Last 5 minutes
            countdownEl.parentElement.style.animationDuration = '1s';
        } else if (timeLeft <= 600) { // Last 10 minutes
            countdownEl.parentElement.style.animationDuration = '1.5s';
        }
        
        timeLeft--;
    }
    
    // Update immediately and then every second
    updateTimer();
    setInterval(updateTimer, 1000);
    
    // Track timer view
    window.DOJJJO.analytics.trackEvent('urgency_timer_viewed', {
        initial_time: timeLeft
    });
}

/**
 * A/B Testing
 */
function initializeABTesting() {
    // Simple A/B test for CTA text
    const variants = ['control', 'variant_a', 'variant_b'];
    const variant = variants[Math.floor(Math.random() * variants.length)];
    
    window.DOJJJO.state.conversionVariant = variant;
    
    // Apply variant changes
    const heroCTA = document.getElementById('heroCTA');
    if (heroCTA && variant === 'variant_a') {
        heroCTA.textContent = 'STOP BUILDING SHIT ⚡ GET FRAMEWORK';
    } else if (heroCTA && variant === 'variant_b') {
        heroCTA.textContent = 'GET $100K+ METHODOLOGY ⚡';
    }
    
    // Track variant assignment
    window.DOJJJO.analytics.trackEvent('ab_test_assigned', {
        test_name: 'hero_cta',
        variant: variant
    });
}

/**
 * Intersection Observer for Animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Track section view
                const sectionId = entry.target.id || entry.target.className;
                window.DOJJJO.analytics.trackEvent('section_viewed', {
                    section: sectionId
                });
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('.section, .fear-card, .email-step').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

/**
 * Form Event Handlers
 */
function setupFormHandlers() {
    // Email form submission
    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', submitEmailForm);
    }
    
    // Real-time email validation
    const emailInput = document.getElementById('emailInput');
    if (emailInput) {
        const validateInput = debounce(() => {
            const email = emailInput.value.trim();
            const validation = document.getElementById('emailValidation');
            
            if (email && !validateEmail(email)) {
                validation.textContent = 'Please enter a valid email';
                validation.className = 'input-validation error';
            } else if (email && validateEmail(email)) {
                validation.textContent = '✓ Valid email';
                validation.className = 'input-validation success';
            } else {
                validation.textContent = '';
                validation.className = 'input-validation';
            }
        }, 300);
        
        emailInput.addEventListener('input', validateInput);
    }
}

/**
 * Keyboard Event Handlers
 */
function setupKeyboardHandlers() {
    document.addEventListener('keydown', (event) => {
        // Escape key closes modals
        if (event.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = 'unset';
                
                // Track modal close via escape
                window.DOJJJO.analytics.trackEvent('modal_closed', {
                    method: 'escape_key'
                });
            }
        }
        
        // Enter key in email input submits form
        if (event.key === 'Enter' && event.target.id === 'emailInput') {
            const emailForm = document.getElementById('emailForm');
            if (emailForm) {
                emailForm.dispatchEvent(new Event('submit'));
            }
        }
    });
}

/**
 * Performance Monitoring
 */
function initializePerformanceMonitoring() {
    // Track page load performance
    window.addEventListener('load', () => {
        setTimeout(() => {
            const navigation = performance.getEntriesByType('navigation')[0];
            
            window.DOJJJO.analytics.trackEvent('page_performance', {
                load_time: navigation.loadEventEnd - navigation.loadEventStart,
                dom_content_loaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                first_contentful_paint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0
            });
        }, 1000);
    });
    
    // Track scroll depth
    let maxScrollDepth = 0;
    window.addEventListener('scroll', debounce(() => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScrollDepth) {
            maxScrollDepth = scrollPercent;
            
            // Track scroll milestones
            if (maxScrollDepth >= 25 && maxScrollDepth < 50) {
                window.DOJJJO.analytics.trackEvent('scroll_depth', { depth: '25%' });
            } else if (maxScrollDepth >= 50 && maxScrollDepth < 75) {
                window.DOJJJO.analytics.trackEvent('scroll_depth', { depth: '50%' });
            } else if (maxScrollDepth >= 75 && maxScrollDepth < 100) {
                window.DOJJJO.analytics.trackEvent('scroll_depth', { depth: '75%' });
            } else if (maxScrollDepth >= 100) {
                window.DOJJJO.analytics.trackEvent('scroll_depth', { depth: '100%' });
            }
        }
    }, 250));
}

/**
 * Initialize Application
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔥 DOJJJO Interactive Flows Initialized');
    
    // Initialize all components
    setupFormHandlers();
    setupKeyboardHandlers();
    initializeABTesting();
    initializeLiveActivity();
    initializeUrgencyTimer();
    initializeScrollAnimations();
    initializePerformanceMonitoring();
    
    // Track page view
    window.DOJJJO.analytics.trackEvent('page_viewed', {
        page: 'interactive_flows',
        user_agent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        referrer: document.referrer || 'direct'
    });
    
    console.log('📊 Analytics initialized. Session ID:', window.DOJJJO.state.sessionId);
});