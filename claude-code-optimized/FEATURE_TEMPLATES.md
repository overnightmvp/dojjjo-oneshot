# DOJJJO Interactive Flows - Feature Templates
*Reusable Implementation Patterns for Claude Code*

---

## 🎯 **TEMPLATE PHILOSOPHY**

**Reusability First**: Every template designed for maximum code reuse  
**Claude Code Optimized**: Structured for rapid automated generation  
**Brutal Consistency**: Uncompromising design system enforcement  
**Conversion Focus**: Every pattern optimized for user action  

---

## 🏗️ **FOUNDATION TEMPLATES**

### **React Component Base Template**
```typescript
// Base Component Template for Claude Code Generation
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/utils/className';
import { useBrutalAnalytics } from '@/hooks/useBrutalAnalytics';
import { useBrutalTheme } from '@/hooks/useBrutalTheme';

interface BaseComponentProps {
  // Standard Props
  className?: string;
  children?: React.ReactNode;
  testId?: string;
  
  // Brutal System Props
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  brutal?: boolean; // Force brutal styling
  
  // Conversion Props
  trackingId?: string;
  conversionGoal?: string;
  abTestVariant?: string;
  
  // Interaction Props
  onClick?: (event: React.MouseEvent) => void;
  onHover?: () => void;
  onFocus?: () => void;
  
  // Accessibility Props
  ariaLabel?: string;
  ariaDescribedBy?: string;
  role?: string;
  
  // Performance Props
  lazy?: boolean;
  preload?: boolean;
}

const BaseComponent: React.FC<BaseComponentProps> = ({
  className,
  children,
  testId,
  variant = 'primary',
  size = 'medium',
  brutal = true,
  trackingId,
  conversionGoal,
  abTestVariant,
  onClick,
  onHover,
  onFocus,
  ariaLabel,
  ariaDescribedBy,
  role,
  lazy = false,
  preload = false,
  ...props
}) => {
  // Hooks
  const { trackEvent } = useBrutalAnalytics();
  const { theme } = useBrutalTheme();
  const elementRef = useRef<HTMLDivElement>(null);
  
  // State
  const [isVisible, setIsVisible] = useState(!lazy);
  const [isInteracted, setIsInteracted] = useState(false);
  
  // Effects
  useEffect(() => {
    if (lazy && elementRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(elementRef.current);
      return () => observer.disconnect();
    }
  }, [lazy]);
  
  // Event Handlers
  const handleClick = (event: React.MouseEvent) => {
    if (trackingId) {
      trackEvent('component_click', {
        componentType: 'BaseComponent',
        variant,
        size,
        trackingId,
        conversionGoal,
        abTestVariant
      });
    }
    setIsInteracted(true);
    onClick?.(event);
  };
  
  const handleHover = () => {
    if (trackingId) {
      trackEvent('component_hover', {
        componentType: 'BaseComponent',
        trackingId
      });
    }
    onHover?.();
  };
  
  // Class Names
  const componentClasses = cn(
    // Base classes
    'brutal-component',
    `brutal-component--${variant}`,
    `brutal-component--${size}`,
    
    // Conditional classes
    {
      'brutal-component--brutal': brutal,
      'brutal-component--interacted': isInteracted,
      'brutal-component--lazy': lazy,
      'brutal-component--visible': isVisible
    },
    
    // Custom className
    className
  );
  
  // Render
  if (lazy && !isVisible) {
    return <div ref={elementRef} className="brutal-component--placeholder" />;
  }
  
  return (
    <div
      ref={elementRef}
      className={componentClasses}
      data-testid={testId}
      onClick={handleClick}
      onMouseEnter={handleHover}
      onFocus={onFocus}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      role={role}
      {...props}
    >
      {children}
    </div>
  );
};

export default BaseComponent;
```

### **CSS Module Template**
```css
/* Component.module.css - Base CSS Template */

/* Base Component Styles */
.brutal-component {
  /* Layout */
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  /* Typography */
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-medium);
  
  /* Colors */
  background-color: var(--brutal-white);
  color: var(--brutal-black);
  
  /* Borders */
  border: var(--brutal-border);
  border-radius: var(--brutal-radius-none);
  
  /* Shadows */
  box-shadow: var(--brutal-shadow-md);
  
  /* Transitions */
  transition: all var(--brutal-duration-normal) var(--brutal-ease-out);
  
  /* Performance */
  will-change: transform, box-shadow;
  backface-visibility: hidden;
}

/* Variant Styles */
.brutal-component--primary {
  background-color: var(--brutal-red);
  color: var(--brutal-white);
  border-color: var(--brutal-black);
}

.brutal-component--secondary {
  background-color: var(--brutal-white);
  color: var(--brutal-black);
  border-color: var(--brutal-red);
}

.brutal-component--ghost {
  background-color: transparent;
  color: var(--brutal-black);
  border-color: var(--brutal-black);
  box-shadow: none;
}

/* Size Variants */
.brutal-component--small {
  padding: var(--brutal-space-2) var(--brutal-space-4);
  font-size: var(--brutal-text-sm);
  min-height: 2rem;
}

.brutal-component--medium {
  padding: var(--brutal-space-3) var(--brutal-space-6);
  font-size: var(--brutal-text-base);
  min-height: var(--brutal-touch-target);
}

.brutal-component--large {
  padding: var(--brutal-space-4) var(--brutal-space-8);
  font-size: var(--brutal-text-lg);
  min-height: var(--brutal-touch-large);
}

/* Interactive States */
.brutal-component:hover {
  transform: translateY(-2px);
  box-shadow: var(--brutal-shadow-lg);
}

.brutal-component:active {
  transform: translateY(1px);
  box-shadow: var(--brutal-shadow-sm);
}

.brutal-component:focus {
  outline: 2px solid var(--brutal-red);
  outline-offset: 2px;
}

/* Brutal Mode Enhancement */
.brutal-component--brutal {
  border-width: var(--brutal-border-thick);
  font-weight: var(--brutal-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.brutal-component--brutal:hover {
  transform: translateY(-4px);
  box-shadow: var(--brutal-shadow-xl);
}

/* Lazy Loading States */
.brutal-component--placeholder {
  min-height: var(--brutal-touch-target);
  background: var(--brutal-gray-100);
  border: 1px dashed var(--brutal-gray-500);
}

.brutal-component--visible {
  animation: brutal-fade-in var(--brutal-duration-slow) var(--brutal-ease-out);
}

@keyframes brutal-fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive Behavior */
@media (max-width: 767px) {
  .brutal-component {
    width: 100%;
    min-height: var(--brutal-touch-target);
  }
  
  .brutal-component--medium,
  .brutal-component--large {
    font-size: var(--brutal-text-base);
    padding: var(--brutal-space-3) var(--brutal-space-4);
  }
}

@media (min-width: 1024px) {
  .brutal-component:hover {
    transform: translateY(-3px);
  }
  
  .brutal-component--brutal:hover {
    transform: translateY(-5px);
  }
}

/* High Contrast Mode */
@media (prefers-contrast: high) {
  .brutal-component {
    border-width: var(--brutal-border-thick);
    box-shadow: var(--brutal-shadow-lg);
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .brutal-component {
    transition: none;
  }
  
  .brutal-component--visible {
    animation: none;
  }
}
```

---

## 🎨 **UI COMPONENT TEMPLATES**

### **Brutal Button Template**
```typescript
// BrutalButton.tsx - Complete Button Component Template
interface BrutalButtonProps extends BaseComponentProps {
  // Button-specific props
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  
  // Icon props
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  
  // Button variants
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  
  // Visual props
  fullWidth?: boolean;
  elevated?: boolean;
  
  // Conversion props
  urgency?: 'none' | 'low' | 'medium' | 'high';
  pulseEffect?: boolean;
}

const BrutalButton: React.FC<BrutalButtonProps> = ({
  type = 'button',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  variant = 'primary',
  fullWidth = false,
  elevated = false,
  urgency = 'none',
  pulseEffect = false,
  children,
  onClick,
  ...baseProps
}) => {
  // Component-specific logic
  const handleClick = (event: React.MouseEvent) => {
    if (disabled || loading) return;
    onClick?.(event);
  };
  
  // Dynamic class composition
  const buttonClasses = cn(
    'brutal-button',
    `brutal-button--${variant}`,
    `brutal-button--${baseProps.size}`,
    {
      'brutal-button--disabled': disabled,
      'brutal-button--loading': loading,
      'brutal-button--full-width': fullWidth,
      'brutal-button--elevated': elevated,
      'brutal-button--urgent': urgency !== 'none',
      [`brutal-button--urgency-${urgency}`]: urgency !== 'none',
      'brutal-button--pulse': pulseEffect
    }
  );
  
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={buttonClasses}
      onClick={handleClick}
      {...baseProps}
    >
      {loading ? (
        <span className="brutal-button__spinner" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <span className="brutal-button__icon brutal-button__icon--left">
              {icon}
            </span>
          )}
          <span className="brutal-button__text">{children}</span>
          {icon && iconPosition === 'right' && (
            <span className="brutal-button__icon brutal-button__icon--right">
              {icon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

// CSS for BrutalButton
.brutal-button {
  /* Base button styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--brutal-space-2);
  
  /* Typography */
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-bold);
  text-decoration: none;
  text-align: center;
  white-space: nowrap;
  
  /* Interaction */
  cursor: pointer;
  user-select: none;
  
  /* Transitions */
  transition: all var(--brutal-duration-normal) var(--brutal-ease-out);
  
  /* Accessibility */
  outline: none;
  
  /* Performance */
  will-change: transform, box-shadow;
}

.brutal-button--primary {
  background: var(--brutal-red);
  color: var(--brutal-white);
  border: var(--brutal-border);
  box-shadow: var(--brutal-shadow-md);
}

.brutal-button--danger {
  background: var(--brutal-error);
  color: var(--brutal-white);
  border: var(--brutal-border);
}

.brutal-button--success {
  background: var(--brutal-success);
  color: var(--brutal-white);
  border: var(--brutal-border);
}

.brutal-button--disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.brutal-button--loading {
  position: relative;
  color: transparent;
}

.brutal-button__spinner {
  position: absolute;
  width: 1rem;
  height: 1rem;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: brutal-spin 1s linear infinite;
}

.brutal-button--urgency-high {
  animation: brutal-urgent-pulse 2s infinite;
}

.brutal-button--pulse {
  animation: brutal-button-pulse 3s infinite;
}

@keyframes brutal-urgent-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes brutal-button-pulse {
  0%, 100% { box-shadow: var(--brutal-shadow-md); }
  50% { box-shadow: var(--brutal-shadow-lg), 0 0 20px rgba(239, 68, 68, 0.3); }
}

@keyframes brutal-spin {
  to { transform: rotate(360deg); }
}
```

### **Brutal Form Template**
```typescript
// BrutalForm.tsx - Complete Form Component Template
interface BrutalFormProps {
  onSubmit: (data: Record<string, any>) => void;
  onValidationError: (errors: Record<string, string>) => void;
  
  // Form configuration
  fields: FormField[];
  validation?: ValidationRules;
  layout?: 'single-column' | 'multi-column' | 'stepped';
  
  // Styling
  brutal?: boolean;
  compact?: boolean;
  
  // Conversion optimization
  psychology?: 'urgency' | 'trust' | 'curiosity';
  socialProof?: string;
  urgencyMessage?: string;
  
  // Behavior
  realTimeValidation?: boolean;
  autoFocus?: boolean;
  saveProgress?: boolean;
}

interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'select' | 'checkbox' | 'radio';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: FieldValidation;
}

const BrutalForm: React.FC<BrutalFormProps> = ({
  onSubmit,
  onValidationError,
  fields,
  validation,
  layout = 'single-column',
  brutal = true,
  compact = false,
  psychology = 'trust',
  socialProof,
  urgencyMessage,
  realTimeValidation = true,
  autoFocus = true,
  saveProgress = false
}) => {
  // Form state management
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // Form submission handler
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await onSubmit(formData);
      } catch (error) {
        // Handle submission error
      } finally {
        setIsSubmitting(false);
      }
    } else {
      onValidationError(errors);
    }
  };
  
  // Validation logic
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    fields.forEach(field => {
      const value = formData[field.id];
      
      if (field.required && !value) {
        newErrors[field.id] = `${field.label} is required`;
      }
      
      if (field.validation && value) {
        const validationResult = field.validation(value);
        if (!validationResult.isValid) {
          newErrors[field.id] = validationResult.message;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Psychology messaging
  const psychologyMessages = {
    urgency: "⚡ Limited time - secure your spot now",
    trust: "🔒 Your information is secure and private",
    curiosity: "🎯 Join thousands who've transformed their business"
  };
  
  return (
    <form
      className={cn(
        'brutal-form',
        `brutal-form--${layout}`,
        {
          'brutal-form--brutal': brutal,
          'brutal-form--compact': compact
        }
      )}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Psychology message */}
      {psychology && (
        <div className={`brutal-form__psychology brutal-form__psychology--${psychology}`}>
          {psychologyMessages[psychology]}
        </div>
      )}
      
      {/* Social proof */}
      {socialProof && (
        <div className="brutal-form__social-proof">
          {socialProof}
        </div>
      )}
      
      {/* Form fields */}
      <div className="brutal-form__fields">
        {fields.map((field, index) => (
          <FormField
            key={field.id}
            field={field}
            value={formData[field.id] || ''}
            error={errors[field.id]}
            touched={touched[field.id]}
            autoFocus={autoFocus && index === 0}
            onChange={(value) => setFormData(prev => ({ ...prev, [field.id]: value }))}
            onBlur={() => setTouched(prev => ({ ...prev, [field.id]: true }))}
            realTimeValidation={realTimeValidation}
          />
        ))}
      </div>
      
      {/* Urgency message */}
      {urgencyMessage && (
        <div className="brutal-form__urgency">
          {urgencyMessage}
        </div>
      )}
      
      {/* Submit button */}
      <BrutalButton
        type="submit"
        variant="primary"
        size="large"
        fullWidth
        loading={isSubmitting}
        disabled={isSubmitting}
        brutal={brutal}
        urgency={urgencyMessage ? 'high' : 'none'}
      >
        {isSubmitting ? 'Processing...' : 'Submit'}
      </BrutalButton>
    </form>
  );
};
```

---

## 🎯 **USER FLOW TEMPLATES**

### **Modal Flow Template**
```typescript
// BrutalModal.tsx - Complete Modal Flow Template
interface BrutalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  
  // Content
  title?: string;
  children: React.ReactNode;
  
  // Behavior
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  preventScroll?: boolean;
  
  // Styling
  size?: 'small' | 'medium' | 'large' | 'fullscreen';
  variant?: 'default' | 'urgent' | 'success' | 'error';
  
  // Conversion
  conversionType?: 'email-capture' | 'exit-intent' | 'upgrade' | 'feedback';
  urgencyLevel?: 'none' | 'low' | 'medium' | 'high';
  
  // Analytics
  trackingId?: string;
  onModalView?: () => void;
  onModalInteraction?: (action: string) => void;
}

const BrutalModal: React.FC<BrutalModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  children,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  preventScroll = true,
  size = 'medium',
  variant = 'default',
  conversionType,
  urgencyLevel = 'none',
  trackingId,
  onModalView,
  onModalInteraction
}) => {
  // Modal state and effects
  useEffect(() => {
    if (isOpen) {
      onModalView?.();
      
      if (preventScroll) {
        document.body.style.overflow = 'hidden';
      }
      
      if (closeOnEscape) {
        const handleEscape = (event: KeyboardEvent) => {
          if (event.key === 'Escape') {
            onClose();
          }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
      }
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeOnEscape, preventScroll, onModalView, onClose]);
  
  // Don't render if not open
  if (!isOpen) return null;
  
  // Event handlers
  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && closeOnOverlayClick) {
      onModalInteraction?.('overlay_close');
      onClose();
    }
  };
  
  const handleConfirm = () => {
    onModalInteraction?.('confirm');
    onConfirm?.();
  };
  
  const handleClose = () => {
    onModalInteraction?.('close_button');
    onClose();
  };
  
  return (
    <div
      className={cn(
        'brutal-modal-overlay',
        `brutal-modal-overlay--${variant}`,
        {
          [`brutal-modal-overlay--urgency-${urgencyLevel}`]: urgencyLevel !== 'none'
        }
      )}
      onClick={handleOverlayClick}
      data-testid={trackingId}
    >
      <div
        className={cn(
          'brutal-modal',
          `brutal-modal--${size}`,
          `brutal-modal--${variant}`,
          {
            'brutal-modal--conversion': conversionType,
            [`brutal-modal--${conversionType}`]: conversionType
          }
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Modal header */}
        <div className="brutal-modal__header">
          {title && (
            <h2 id="modal-title" className="brutal-modal__title">
              {title}
            </h2>
          )}
          <button
            className="brutal-modal__close"
            onClick={handleClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        
        {/* Modal content */}
        <div className="brutal-modal__content">
          {children}
        </div>
        
        {/* Modal footer (if confirm action exists) */}
        {onConfirm && (
          <div className="brutal-modal__footer">
            <BrutalButton
              variant="ghost"
              onClick={handleClose}
            >
              Cancel
            </BrutalButton>
            <BrutalButton
              variant="primary"
              onClick={handleConfirm}
              urgency={urgencyLevel !== 'none' ? urgencyLevel : undefined}
            >
              Confirm
            </BrutalButton>
          </div>
        )}
      </div>
    </div>
  );
};

// CSS for BrutalModal
.brutal-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: brutal-modal-fade-in 0.2s ease-out;
}

.brutal-modal {
  background: var(--brutal-white);
  border: var(--brutal-border-thick);
  box-shadow: var(--brutal-shadow-xl);
  max-height: 90vh;
  overflow-y: auto;
  animation: brutal-modal-slide-up 0.3s ease-out;
}

.brutal-modal--small { max-width: 400px; }
.brutal-modal--medium { max-width: 600px; }
.brutal-modal--large { max-width: 800px; }
.brutal-modal--fullscreen {
  width: 100vw;
  height: 100vh;
  max-width: none;
  max-height: none;
}

.brutal-modal--urgent {
  border-color: var(--brutal-red);
  border-width: 4px;
}

.brutal-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--brutal-space-6);
  border-bottom: var(--brutal-border);
}

.brutal-modal__title {
  font-size: var(--brutal-text-xl);
  font-weight: var(--brutal-weight-bold);
  color: var(--brutal-black);
  margin: 0;
}

.brutal-modal__close {
  background: none;
  border: none;
  font-size: var(--brutal-text-xl);
  font-weight: var(--brutal-weight-bold);
  cursor: pointer;
  padding: var(--brutal-space-2);
  color: var(--brutal-black);
  transition: color var(--brutal-duration-normal) ease;
}

.brutal-modal__close:hover {
  color: var(--brutal-red);
}

.brutal-modal__content {
  padding: var(--brutal-space-6);
}

.brutal-modal__footer {
  display: flex;
  gap: var(--brutal-space-4);
  justify-content: flex-end;
  padding: var(--brutal-space-6);
  border-top: var(--brutal-border);
}

@keyframes brutal-modal-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes brutal-modal-slide-up {
  from { 
    opacity: 0;
    transform: translateY(50px) scale(0.95);
  }
  to { 
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Mobile Responsiveness */
@media (max-width: 767px) {
  .brutal-modal {
    margin: var(--brutal-space-4);
    max-width: calc(100vw - 2rem);
  }
  
  .brutal-modal--fullscreen {
    margin: 0;
    border: none;
  }
}
```

### **Multi-Step Flow Template**
```typescript
// BrutalWizard.tsx - Complete Multi-Step Flow Template
interface BrutalWizardProps {
  steps: WizardStep[];
  onComplete: (data: Record<string, any>) => void;
  onStepChange?: (currentStep: number, direction: 'next' | 'previous') => void;
  
  // Behavior
  allowBackNavigation?: boolean;
  validateOnStepChange?: boolean;
  saveProgressLocally?: boolean;
  
  // Styling
  showProgress?: boolean;
  progressType?: 'bar' | 'dots' | 'numbers';
  
  // Conversion
  completionPressure?: boolean;
  timeTracking?: boolean;
  abandonmentPrevention?: boolean;
}

interface WizardStep {
  id: string;
  title: string;
  subtitle?: string;
  component: React.ComponentType<WizardStepProps>;
  validation?: (data: any) => { isValid: boolean; errors: string[] };
  optional?: boolean;
  estimatedTime?: number; // in seconds
}

interface WizardStepProps {
  data: Record<string, any>;
  errors: string[];
  onDataChange: (data: Partial<Record<string, any>>) => void;
  onNext: () => void;
  onPrevious: () => void;
  isFirst: boolean;
  isLast: boolean;
  isLoading: boolean;
}

const BrutalWizard: React.FC<BrutalWizardProps> = ({
  steps,
  onComplete,
  onStepChange,
  allowBackNavigation = true,
  validateOnStepChange = true,
  saveProgressLocally = true,
  showProgress = true,
  progressType = 'bar',
  completionPressure = false,
  timeTracking = false,
  abandonmentPrevention = false
}) => {
  // Wizard state
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [wizardData, setWizardData] = useState<Record<string, any>>({});
  const [stepErrors, setStepErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [startTime] = useState(Date.now());
  const [stepStartTime, setStepStartTime] = useState(Date.now());
  
  // Current step
  const currentStep = steps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;
  const progressPercentage = ((currentStepIndex + 1) / steps.length) * 100;
  
  // Local storage for progress saving
  useEffect(() => {
    if (saveProgressLocally) {
      const savedData = localStorage.getItem('brutal-wizard-progress');
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          setWizardData(parsed.data || {});
          setCurrentStepIndex(parsed.currentStep || 0);
        } catch (error) {
          console.warn('Failed to restore wizard progress');
        }
      }
    }
  }, [saveProgressLocally]);
  
  // Save progress to local storage
  useEffect(() => {
    if (saveProgressLocally) {
      localStorage.setItem('brutal-wizard-progress', JSON.stringify({
        data: wizardData,
        currentStep: currentStepIndex,
        timestamp: Date.now()
      }));
    }
  }, [wizardData, currentStepIndex, saveProgressLocally]);
  
  // Step navigation handlers
  const handleNext = async () => {
    if (validateOnStepChange && currentStep.validation) {
      const validation = currentStep.validation(wizardData);
      if (!validation.isValid) {
        setStepErrors(validation.errors);
        return;
      }
    }
    
    setStepErrors([]);
    
    if (isLastStep) {
      setIsLoading(true);
      try {
        await onComplete(wizardData);
        if (saveProgressLocally) {
          localStorage.removeItem('brutal-wizard-progress');
        }
      } catch (error) {
        setStepErrors(['Failed to complete wizard. Please try again.']);
      } finally {
        setIsLoading(false);
      }
    } else {
      const nextStep = currentStepIndex + 1;
      setCurrentStepIndex(nextStep);
      setStepStartTime(Date.now());
      onStepChange?.(nextStep, 'next');
    }
  };
  
  const handlePrevious = () => {
    if (!allowBackNavigation || isFirstStep) return;
    
    const previousStep = currentStepIndex - 1;
    setCurrentStepIndex(previousStep);
    setStepStartTime(Date.now());
    setStepErrors([]);
    onStepChange?.(previousStep, 'previous');
  };
  
  const handleDataChange = (data: Partial<Record<string, any>>) => {
    setWizardData(prev => ({ ...prev, ...data }));
  };
  
  // Progress indicator component
  const ProgressIndicator = () => {
    if (!showProgress) return null;
    
    switch (progressType) {
      case 'bar':
        return (
          <div className="brutal-wizard__progress-bar">
            <div 
              className="brutal-wizard__progress-fill"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        );
      
      case 'dots':
        return (
          <div className="brutal-wizard__progress-dots">
            {steps.map((_, index) => (
              <div
                key={index}
                className={cn(
                  'brutal-wizard__progress-dot',
                  {
                    'brutal-wizard__progress-dot--active': index === currentStepIndex,
                    'brutal-wizard__progress-dot--completed': index < currentStepIndex
                  }
                )}
              />
            ))}
          </div>
        );
      
      case 'numbers':
        return (
          <div className="brutal-wizard__progress-numbers">
            <span className="brutal-wizard__current-step">{currentStepIndex + 1}</span>
            <span className="brutal-wizard__step-separator">/</span>
            <span className="brutal-wizard__total-steps">{steps.length}</span>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  // Current step component
  const StepComponent = currentStep.component;
  
  return (
    <div className="brutal-wizard">
      {/* Wizard header */}
      <div className="brutal-wizard__header">
        <ProgressIndicator />
        
        {completionPressure && (
          <div className="brutal-wizard__pressure">
            {Math.round(100 - ((steps.length - currentStepIndex - 1) / steps.length * 100))}% complete
          </div>
        )}
        
        {timeTracking && currentStep.estimatedTime && (
          <div className="brutal-wizard__time-estimate">
            ~{currentStep.estimatedTime}s remaining
          </div>
        )}
      </div>
      
      {/* Step content */}
      <div className="brutal-wizard__step">
        <div className="brutal-wizard__step-header">
          <h2 className="brutal-wizard__step-title">{currentStep.title}</h2>
          {currentStep.subtitle && (
            <p className="brutal-wizard__step-subtitle">{currentStep.subtitle}</p>
          )}
        </div>
        
        {/* Errors */}
        {stepErrors.length > 0 && (
          <div className="brutal-wizard__errors">
            {stepErrors.map((error, index) => (
              <div key={index} className="brutal-wizard__error">
                {error}
              </div>
            ))}
          </div>
        )}
        
        {/* Step component */}
        <div className="brutal-wizard__step-content">
          <StepComponent
            data={wizardData}
            errors={stepErrors}
            onDataChange={handleDataChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirst={isFirstStep}
            isLast={isLastStep}
            isLoading={isLoading}
          />
        </div>
      </div>
      
      {/* Wizard navigation */}
      <div className="brutal-wizard__navigation">
        {allowBackNavigation && !isFirstStep && (
          <BrutalButton
            variant="ghost"
            onClick={handlePrevious}
            disabled={isLoading}
          >
            Previous
          </BrutalButton>
        )}
        
        <BrutalButton
          variant="primary"
          onClick={handleNext}
          loading={isLoading}
          disabled={isLoading}
          urgency={isLastStep ? 'high' : 'none'}
        >
          {isLastStep ? 'Complete' : 'Next'}
        </BrutalButton>
      </div>
    </div>
  );
};
```

---

## 🛠️ **CLAUDE CODE GENERATION COMMANDS**

### **Component Generation Template**
```bash
# Claude Code Command for Component Generation
"Generate complete [COMPONENT_NAME] component for DOJJJO Interactive Flows using the following template:

BASE TEMPLATE: Use BaseComponent template with brutal design system
COMPONENT TYPE: [Button | Form | Modal | Card | Navigation | etc.]

REQUIREMENTS:
- TypeScript React component with full prop interface
- Brutal design system compliance (#EF4444 red, #000000 black, #FFFFFF white)
- Responsive behavior (mobile/tablet/desktop)
- Accessibility compliance (WCAG 2.1 AA)
- Performance optimization (60fps animations, GPU acceleration)
- Analytics integration hooks
- A/B testing support
- Conversion optimization features

SPECIFIC FEATURES:
[List specific features for the component]

STYLING REQUIREMENTS:
- Hard shadows (4px 4px 0px), no blur
- Bold typography, uppercase CTAs
- Sharp easing functions, no soft curves
- Minimal border radius (0-4px maximum)
- GPU-accelerated animations

EXPECTED OUTPUT:
- Component TypeScript file
- CSS module with all variants and states
- Usage examples and documentation
- Test file with comprehensive coverage
- Storybook story for design system"
```

### **Feature Flow Generation Template**
```bash
# Claude Code Command for Complete Feature Flow
"Generate complete [FEATURE_NAME] flow for DOJJJO Interactive Flows with the following specifications:

FLOW TYPE: [Email Capture | Onboarding | Assessment | Checkout | etc.]
USER JOURNEY: [Describe the complete user journey]

COMPONENTS NEEDED:
- [List all components required for the flow]
- State management system
- Analytics tracking
- Error handling
- Success states

CONVERSION OPTIMIZATION:
- Psychology triggers: [fear appeal | social proof | scarcity | urgency]
- A/B testing framework integration
- Funnel tracking and analytics
- Abandonment prevention
- Progress indicators

TECHNICAL REQUIREMENTS:
- React TypeScript implementation
- Brutal design system enforcement
- 60fps performance across all devices
- Accessibility compliance
- SEO optimization where applicable
- Error boundary implementation

RESPONSIVE BEHAVIOR:
- Mobile-first approach with touch optimization
- Tablet-specific enhancements
- Desktop hover effects and shortcuts
- Cross-platform consistency

EXPECTED OUTPUT:
- Complete flow implementation with all components
- State management and data flow
- Analytics integration
- Responsive CSS with brutal styling
- Comprehensive testing suite
- Documentation and usage examples"
```

---

**BRUTAL TRUTH**: These feature templates provide the foundation for rapid, consistent development while maintaining the uncompromising brutal aesthetic and conversion optimization focus. Every template is designed for Claude Code automation, ensuring that generated components and flows serve the ultimate goal of systematic business growth through user action.