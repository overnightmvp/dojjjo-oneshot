/**
 * DOJJJO Conversion Tracking & Analytics
 * Advanced tracking for conversion optimization
 */

// Conversion tracking configuration
window.DOJJJO.conversion = {
    config: {
        trackingEnabled: true,
        debugMode: true, // Set to false in production
        conversionGoals: {
            email_capture: { value: 10, currency: 'USD' },
            assessment_completion: { value: 25, currency: 'USD' },
            framework_download: { value: 50, currency: 'USD' }
        },
        abTests: {
            hero_cta: {
                variants: ['control', 'variant_a', 'variant_b'],
                trafficSplit: [0.34, 0.33, 0.33]
            },
            email_form: {
                variants: ['modal', 'inline'],
                trafficSplit: [0.5, 0.5]
            }
        }
    },
    
    // Conversion funnel tracking
    funnel: {
        steps: [
            'page_view',
            'hero_cta_view',
            'hero_cta_click',
            'email_modal_view',
            'email_submit',
            'conversion_complete'
        ],
        userProgress: {},
        
        trackStep: function(stepName, properties = {}) {
            const sessionId = window.DOJJJO.state.sessionId;
            
            if (!this.userProgress[sessionId]) {
                this.userProgress[sessionId] = {
                    steps: [],
                    startTime: Date.now(),
                    variant: window.DOJJJO.state.conversionVariant
                };
            }
            
            const stepData = {
                step: stepName,
                timestamp: Date.now(),
                properties: properties,
                timeFromStart: Date.now() - this.userProgress[sessionId].startTime
            };
            
            this.userProgress[sessionId].steps.push(stepData);
            
            // Calculate conversion rate for this step
            const conversionRate = this.calculateStepConversion(stepName);
            
            // Track the funnel step
            window.DOJJJO.analytics.trackEvent('funnel_step', {
                step_name: stepName,
                step_index: this.steps.indexOf(stepName),
                conversion_rate: conversionRate,
                time_from_start: stepData.timeFromStart,
                ...properties
            });
            
            // Check for drop-off patterns
            this.analyzeDropOff(sessionId, stepName);
        },
        
        calculateStepConversion: function(stepName) {
            const totalSessions = Object.keys(this.userProgress).length;
            const completedStep = Object.values(this.userProgress)
                .filter(session => session.steps.some(step => step.step === stepName)).length;
            
            return totalSessions > 0 ? (completedStep / totalSessions * 100).toFixed(2) : 0;
        },
        
        analyzeDropOff: function(sessionId, currentStep) {
            const userSession = this.userProgress[sessionId];
            const stepIndex = this.steps.indexOf(currentStep);
            
            // Check if user skipped steps (indicates confusion)
            const completedSteps = userSession.steps.map(s => s.step);
            const expectedSteps = this.steps.slice(0, stepIndex + 1);
            const skippedSteps = expectedSteps.filter(step => !completedSteps.includes(step));
            
            if (skippedSteps.length > 0) {
                window.DOJJJO.analytics.trackEvent('funnel_skip_detected', {
                    skipped_steps: skippedSteps,
                    current_step: currentStep,
                    session_id: sessionId
                });
            }
            
            // Track time spent on each step
            if (userSession.steps.length > 1) {
                const previousStep = userSession.steps[userSession.steps.length - 2];
                const timeOnStep = Date.now() - previousStep.timestamp;
                
                window.DOJJJO.analytics.trackEvent('step_time_spent', {
                    step: previousStep.step,
                    time_spent: timeOnStep,
                    next_step: currentStep
                });
                
                // Flag unusually long times (potential confusion)
                if (timeOnStep > 60000) { // More than 1 minute
                    window.DOJJJO.analytics.trackEvent('step_confusion_detected', {
                        step: previousStep.step,
                        time_spent: timeOnStep,
                        session_id: sessionId
                    });
                }
            }
        }
    },
    
    // A/B Testing framework
    abTesting: {
        getVariant: function(testName) {
            const test = window.DOJJJO.conversion.config.abTests[testName];
            if (!test) return 'control';
            
            // Check for existing variant in localStorage
            const storageKey = `dojjjo_ab_${testName}`;
            let variant = localStorage.getItem(storageKey);
            
            if (!variant) {
                // Assign new variant based on traffic split
                const random = Math.random();
                let cumulative = 0;
                
                for (let i = 0; i < test.variants.length; i++) {
                    cumulative += test.trafficSplit[i];
                    if (random <= cumulative) {
                        variant = test.variants[i];
                        break;
                    }
                }
                
                // Store variant for session consistency
                localStorage.setItem(storageKey, variant);
                
                // Track variant assignment
                window.DOJJJO.analytics.trackEvent('ab_variant_assigned', {
                    test_name: testName,
                    variant: variant,
                    random_value: random
                });
            }
            
            return variant;
        },
        
        trackConversion: function(testName, conversionType, value = 0) {
            const variant = this.getVariant(testName);
            
            window.DOJJJO.analytics.trackEvent('ab_conversion', {
                test_name: testName,
                variant: variant,
                conversion_type: conversionType,
                conversion_value: value,
                timestamp: Date.now()
            });
            
            // Calculate conversion rate for this variant
            this.updateVariantStats(testName, variant, conversionType);
        },
        
        updateVariantStats: function(testName, variant, conversionType) {
            const statsKey = `dojjjo_stats_${testName}_${variant}`;
            let stats = JSON.parse(localStorage.getItem(statsKey) || '{"views": 0, "conversions": 0}');
            
            if (conversionType === 'view') {
                stats.views++;
            } else if (conversionType === 'conversion') {
                stats.conversions++;
            }
            
            localStorage.setItem(statsKey, JSON.stringify(stats));
            
            // Calculate conversion rate
            const conversionRate = stats.views > 0 ? (stats.conversions / stats.views * 100).toFixed(2) : 0;
            
            window.DOJJJO.analytics.trackEvent('ab_stats_updated', {
                test_name: testName,
                variant: variant,
                views: stats.views,
                conversions: stats.conversions,
                conversion_rate: conversionRate
            });
        }
    },
    
    // Heat mapping and user behavior
    heatMapping: {
        clicks: [],
        scrollDepth: 0,
        mouseMovements: [],
        
        trackClick: function(event) {
            const clickData = {
                x: event.clientX,
                y: event.clientY,
                element: event.target.tagName.toLowerCase(),
                elementId: event.target.id,
                elementClass: event.target.className,
                timestamp: Date.now(),
                pageX: event.pageX,
                pageY: event.pageY,
                viewport: `${window.innerWidth}x${window.innerHeight}`
            };
            
            this.clicks.push(clickData);
            
            // Batch send clicks every 10 clicks or 30 seconds
            if (this.clicks.length >= 10) {
                this.sendHeatmapData();
            }
            
            window.DOJJJO.analytics.trackEvent('click_tracked', clickData);
        },
        
        trackMouseMovement: function(event) {
            // Sample mouse movements (every 100ms to avoid overwhelming)
            if (Date.now() - this.lastMouseTrack < 100) return;
            this.lastMouseTrack = Date.now();
            
            const moveData = {
                x: event.clientX,
                y: event.clientY,
                timestamp: Date.now()
            };
            
            this.mouseMovements.push(moveData);
            
            // Keep only last 50 movements to manage memory
            if (this.mouseMovements.length > 50) {
                this.mouseMovements.shift();
            }
        },
        
        sendHeatmapData: function() {
            if (this.clicks.length === 0) return;
            
            window.DOJJJO.analytics.trackEvent('heatmap_data', {
                clicks: this.clicks,
                session_id: window.DOJJJO.state.sessionId,
                page_url: window.location.href,
                viewport: `${window.innerWidth}x${window.innerHeight}`
            });
            
            // Clear sent data
            this.clicks = [];
        },
        
        lastMouseTrack: 0
    },
    
    // Exit intent detection
    exitIntent: {
        triggered: false,
        enabled: true,
        
        detect: function(event) {
            if (!this.enabled || this.triggered) return;
            
            // Mouse leaving viewport from top
            if (event.clientY <= 0) {
                this.trigger('mouse_exit');
            }
        },
        
        trigger: function(method) {
            this.triggered = true;
            
            window.DOJJJO.analytics.trackEvent('exit_intent_triggered', {
                method: method,
                time_on_page: Date.now() - window.DOJJJO.state.userStartTime,
                scroll_depth: window.DOJJJO.conversion.heatMapping.scrollDepth,
                session_id: window.DOJJJO.state.sessionId
            });
            
            // Show exit intent modal or take action
            this.showExitIntentModal();
        },
        
        showExitIntentModal: function() {
            // Only show if email not captured
            if (window.DOJJJO.state.emailCaptured) return;
            
            // Create exit intent modal
            const modal = document.createElement('div');
            modal.className = 'modal-overlay exit-intent-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="modal-close" onclick="this.parentElement.parentElement.remove()">✕</button>
                    <div class="modal-header">
                        <h2>⚠️ WAIT! DON'T LEAVE WITHOUT THIS</h2>
                        <p>You're about to miss the $100k+ methodology that's transformed 1,247 businesses</p>
                    </div>
                    <div class="exit-intent-offer">
                        <div class="fear-appeal">
                            <strong>BRUTAL TRUTH:</strong> 73% of entrepreneurs who leave without this framework fail within 12 months
                        </div>
                        <button class="btn-brutal-primary btn-large" onclick="triggerEmailCapture(); this.parentElement.parentElement.parentElement.remove();">
                            GET FRAMEWORK BEFORE LEAVING ⚡
                        </button>
                        <p class="offer-subtext">Takes 30 seconds. Changes everything.</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            window.DOJJJO.analytics.trackEvent('exit_intent_modal_shown');
        }
    },
    
    // Conversion optimization insights
    insights: {
        generateReport: function() {
            const sessions = Object.values(window.DOJJJO.conversion.funnel.userProgress);
            const totalSessions = sessions.length;
            
            if (totalSessions === 0) return null;
            
            // Calculate funnel conversion rates
            const funnelStats = window.DOJJJO.conversion.funnel.steps.map(step => {
                const completed = sessions.filter(session => 
                    session.steps.some(s => s.step === step)
                ).length;
                
                return {
                    step: step,
                    completed: completed,
                    rate: (completed / totalSessions * 100).toFixed(2)
                };
            });
            
            // Calculate average time to conversion
            const conversions = sessions.filter(session => 
                session.steps.some(s => s.step === 'conversion_complete')
            );
            
            const avgTimeToConversion = conversions.length > 0 
                ? conversions.reduce((sum, session) => {
                    const conversionStep = session.steps.find(s => s.step === 'conversion_complete');
                    return sum + conversionStep.timeFromStart;
                }, 0) / conversions.length
                : 0;
            
            // Identify biggest drop-off point
            let biggestDropOff = { step: '', dropRate: 0 };
            for (let i = 1; i < funnelStats.length; i++) {
                const dropRate = funnelStats[i-1].rate - funnelStats[i].rate;
                if (dropRate > biggestDropOff.dropRate) {
                    biggestDropOff = {
                        step: funnelStats[i].step,
                        dropRate: dropRate
                    };
                }
            }
            
            const report = {
                totalSessions: totalSessions,
                overallConversionRate: funnelStats[funnelStats.length - 1]?.rate || 0,
                avgTimeToConversion: Math.round(avgTimeToConversion / 1000), // in seconds
                funnelStats: funnelStats,
                biggestDropOff: biggestDropOff,
                recommendations: this.generateRecommendations(funnelStats, biggestDropOff)
            };
            
            window.DOJJJO.analytics.trackEvent('conversion_report_generated', report);
            
            return report;
        },
        
        generateRecommendations: function(funnelStats, biggestDropOff) {
            const recommendations = [];
            
            // Low hero CTA click rate
            const heroCtaRate = funnelStats.find(s => s.step === 'hero_cta_click')?.rate || 0;
            if (heroCtaRate < 15) {
                recommendations.push({
                    type: 'cta_optimization',
                    priority: 'high',
                    message: 'Hero CTA click rate is low. Consider testing more compelling copy or stronger urgency.',
                    current_rate: heroCtaRate,
                    target_rate: 20
                });
            }
            
            // Email modal abandonment
            const emailModalRate = funnelStats.find(s => s.step === 'email_modal_view')?.rate || 0;
            const emailSubmitRate = funnelStats.find(s => s.step === 'email_submit')?.rate || 0;
            if (emailModalRate > 0 && (emailSubmitRate / emailModalRate * 100) < 60) {
                recommendations.push({
                    type: 'form_optimization',
                    priority: 'medium',
                    message: 'High email modal abandonment. Consider reducing form friction or adding more social proof.',
                    current_rate: (emailSubmitRate / emailModalRate * 100).toFixed(2),
                    target_rate: 70
                });
            }
            
            // Biggest drop-off point
            if (biggestDropOff.dropRate > 20) {
                recommendations.push({
                    type: 'funnel_optimization',
                    priority: 'high',
                    message: `Significant drop-off at ${biggestDropOff.step}. Investigate user experience at this step.`,
                    drop_rate: biggestDropOff.dropRate,
                    step: biggestDropOff.step
                });
            }
            
            return recommendations;
        }
    }
};

// Initialize conversion tracking
function initializeConversionTracking() {
    console.log('📊 Initializing DOJJJO Conversion Tracking');
    
    // Track initial page view in funnel
    window.DOJJJO.conversion.funnel.trackStep('page_view', {
        referrer: document.referrer,
        user_agent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`
    });
    
    // Set up click tracking
    document.addEventListener('click', (event) => {
        window.DOJJJO.conversion.heatMapping.trackClick(event);
        
        // Track specific conversion actions
        if (event.target.id === 'heroCTA') {
            window.DOJJJO.conversion.funnel.trackStep('hero_cta_click', {
                cta_text: event.target.textContent,
                cta_variant: window.DOJJJO.state.conversionVariant
            });
            
            window.DOJJJO.conversion.abTesting.trackConversion('hero_cta', 'click');
        }
    });
    
    // Set up mouse tracking for exit intent
    document.addEventListener('mouseleave', (event) => {
        window.DOJJJO.conversion.exitIntent.detect(event);
    });
    
    // Track mouse movements (sampled)
    document.addEventListener('mousemove', (event) => {
        window.DOJJJO.conversion.heatMapping.trackMouseMovement(event);
    });
    
    // Set up scroll tracking
    let lastScrollDepth = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        window.DOJJJO.conversion.heatMapping.scrollDepth = Math.max(scrollPercent, lastScrollDepth);
        lastScrollDepth = scrollPercent;
    });
    
    // Track when hero CTA comes into view
    const heroCTA = document.getElementById('heroCTA');
    if (heroCTA) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    window.DOJJJO.conversion.funnel.trackStep('hero_cta_view', {
                        cta_variant: window.DOJJJO.state.conversionVariant
                    });
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(heroCTA);
    }
    
    // Set up periodic data sending
    setInterval(() => {
        window.DOJJJO.conversion.heatMapping.sendHeatmapData();
    }, 30000); // Every 30 seconds
    
    // Send data before page unload
    window.addEventListener('beforeunload', () => {
        window.DOJJJO.conversion.heatMapping.sendHeatmapData();
        
        // Track session end
        window.DOJJJO.analytics.trackEvent('session_end', {
            session_duration: Date.now() - window.DOJJJO.state.userStartTime,
            max_scroll_depth: window.DOJJJO.conversion.heatMapping.scrollDepth,
            total_clicks: window.DOJJJO.conversion.heatMapping.clicks.length,
            email_captured: window.DOJJJO.state.emailCaptured
        });
    });
    
    console.log('✅ Conversion tracking initialized');
}

// Enhanced email capture tracking
function trackEmailCaptureFlow() {
    // Track when email modal is viewed
    const emailModal = document.getElementById('emailModal');
    if (emailModal) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.target.classList.contains('active')) {
                    window.DOJJJO.conversion.funnel.trackStep('email_modal_view', {
                        trigger_source: 'hero_cta'
                    });
                    
                    window.DOJJJO.conversion.abTesting.trackConversion('email_form', 'view');
                }
            });
        });
        
        observer.observe(emailModal, { attributes: true, attributeFilter: ['class'] });
    }
    
    // Track email form interactions
    const emailInput = document.getElementById('emailInput');
    if (emailInput) {
        let hasInteracted = false;
        
        emailInput.addEventListener('focus', () => {
            if (!hasInteracted) {
                hasInteracted = true;
                window.DOJJJO.analytics.trackEvent('email_form_interaction', {
                    interaction_type: 'focus'
                });
            }
        });
        
        emailInput.addEventListener('input', () => {
            window.DOJJJO.analytics.trackEvent('email_form_interaction', {
                interaction_type: 'typing',
                input_length: emailInput.value.length
            });
        });
    }
}

// A/B testing for email forms
function setupEmailFormABTest() {
    const variant = window.DOJJJO.conversion.abTesting.getVariant('email_form');
    
    if (variant === 'inline') {
        // Convert modal to inline form (for testing)
        window.DOJJJO.analytics.trackEvent('ab_test_applied', {
            test_name: 'email_form',
            variant: 'inline',
            modification: 'modal_to_inline'
        });
    }
}

// Generate and display conversion insights
function showConversionInsights() {
    if (!window.DOJJJO.conversion.config.debugMode) return;
    
    const report = window.DOJJJO.conversion.insights.generateReport();
    if (!report) return;
    
    console.group('🎯 DOJJJO Conversion Insights');
    console.log('Total Sessions:', report.totalSessions);
    console.log('Overall Conversion Rate:', report.overallConversionRate + '%');
    console.log('Avg Time to Conversion:', report.avgTimeToConversion + 's');
    console.log('Biggest Drop-off:', report.biggestDropOff);
    console.log('Funnel Stats:', report.funnelStats);
    console.log('Recommendations:', report.recommendations);
    console.groupEnd();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeConversionTracking();
    trackEmailCaptureFlow();
    setupEmailFormABTest();
    
    // Show insights after 30 seconds (for debugging)
    if (window.DOJJJO.conversion.config.debugMode) {
        setTimeout(showConversionInsights, 30000);
    }
});

// Export for external use
window.DOJJJO.conversion.showInsights = showConversionInsights;