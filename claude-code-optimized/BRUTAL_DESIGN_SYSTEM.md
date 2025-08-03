# DOJJJO Interactive Flows - Brutal Design System
*Automated Design Token Generation for Claude Code*

---

## 🎯 **DESIGN SYSTEM PHILOSOPHY**

**Brutal Aesthetic**: Uncompromising visual harshness that demands attention  
**Conversion Focus**: Every design decision optimized for user action  
**Automation Ready**: Tokens and components structured for Claude Code generation  
**Performance First**: 60fps animations with GPU acceleration built-in  

---

## 🎨 **DESIGN TOKEN SPECIFICATIONS**

### **Color Palette (STRICT ENFORCEMENT)**
```css
/* Primary Colors - NO EXCEPTIONS */
:root {
  --brutal-red: #EF4444;      /* Primary CTAs, alerts, emphasis */
  --brutal-black: #000000;    /* Borders, text, shadows */
  --brutal-white: #FFFFFF;    /* Backgrounds, contrast */
  
  /* Semantic Colors */
  --brutal-success: #10B981;  /* Success states, confirmations */
  --brutal-error: #EF4444;    /* Error states (same as red) */
  --brutal-warning: #F59E0B;  /* Warning states, caution */
  
  /* Gray Scale (MINIMAL USE) */
  --brutal-gray-100: #F3F4F6; /* Disabled states only */
  --brutal-gray-500: #6B7280; /* Subtle text only */
  --brutal-gray-900: #111827; /* Alternative to black */
  
  /* FORBIDDEN COLORS */
  /* NO pastels, NO gradients, NO soft colors */
  /* NO blue, green, purple unless semantic */
}
```

### **Typography System**
```css
/* Font Stack - System Fonts Only */
:root {
  --brutal-font-primary: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --brutal-font-mono: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", monospace;
  
  /* Font Weights */
  --brutal-weight-normal: 400;
  --brutal-weight-medium: 500;
  --brutal-weight-bold: 700;
  --brutal-weight-black: 900;
  
  /* Font Sizes (16px base) */
  --brutal-text-xs: 0.75rem;    /* 12px - captions */
  --brutal-text-sm: 0.875rem;   /* 14px - small text */
  --brutal-text-base: 1rem;     /* 16px - body text */
  --brutal-text-lg: 1.125rem;   /* 18px - large text */
  --brutal-text-xl: 1.25rem;    /* 20px - subheadings */
  --brutal-text-2xl: 1.5rem;    /* 24px - headings */
  --brutal-text-3xl: 1.875rem;  /* 30px - large headings */
  --brutal-text-4xl: 2.25rem;   /* 36px - hero text */
  --brutal-text-5xl: 3rem;      /* 48px - display text */
  
  /* Line Heights */
  --brutal-leading-tight: 1.25;
  --brutal-leading-normal: 1.5;
  --brutal-leading-relaxed: 1.75;
}

/* Typography Classes */
.brutal-heading {
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-bold);
  line-height: var(--brutal-leading-tight);
  color: var(--brutal-black);
}

.brutal-cta-text {
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-black);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--brutal-white);
}

.brutal-body {
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-normal);
  line-height: var(--brutal-leading-normal);
  color: var(--brutal-black);
}
```

### **Spacing System**
```css
/* Spacing Scale (8px base unit) */
:root {
  --brutal-space-0: 0;
  --brutal-space-1: 0.25rem;  /* 4px */
  --brutal-space-2: 0.5rem;   /* 8px */
  --brutal-space-3: 0.75rem;  /* 12px */
  --brutal-space-4: 1rem;     /* 16px */
  --brutal-space-5: 1.25rem;  /* 20px */
  --brutal-space-6: 1.5rem;   /* 24px */
  --brutal-space-8: 2rem;     /* 32px */
  --brutal-space-10: 2.5rem;  /* 40px */
  --brutal-space-12: 3rem;    /* 48px */
  --brutal-space-16: 4rem;    /* 64px */
  --brutal-space-20: 5rem;    /* 80px */
  --brutal-space-24: 6rem;    /* 96px */
  
  /* Touch Targets */
  --brutal-touch-target: 2.75rem; /* 44px minimum */
  --brutal-touch-large: 3.5rem;   /* 56px large */
}
```

### **Shadow System**
```css
/* Brutal Shadows - NO BLUR */
:root {
  --brutal-shadow-sm: 2px 2px 0px var(--brutal-black);
  --brutal-shadow-md: 4px 4px 0px var(--brutal-black);
  --brutal-shadow-lg: 6px 6px 0px var(--brutal-black);
  --brutal-shadow-xl: 8px 8px 0px var(--brutal-black);
  
  /* Interactive Shadows */
  --brutal-shadow-hover: 6px 6px 0px var(--brutal-black);
  --brutal-shadow-active: 2px 2px 0px var(--brutal-black);
  
  /* FORBIDDEN: No soft shadows, no blur, no rgba shadows */
}
```

### **Border System**
```css
/* Border Specifications */
:root {
  --brutal-border-width: 2px;
  --brutal-border-thick: 4px;
  --brutal-border-color: var(--brutal-black);
  
  /* Border Radius (MINIMAL) */
  --brutal-radius-none: 0;
  --brutal-radius-sm: 0.125rem; /* 2px - use sparingly */
  --brutal-radius-md: 0.25rem;  /* 4px - maximum allowed */
  
  /* Border Styles */
  --brutal-border: var(--brutal-border-width) solid var(--brutal-border-color);
  --brutal-border-thick: var(--brutal-border-thick) solid var(--brutal-border-color);
}
```

---

## 🔧 **COMPONENT SPECIFICATIONS**

### **Brutal Button System**
```typescript
// Button Component Specification
interface BrutalButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'small' | 'medium' | 'large';
  state?: 'default' | 'hover' | 'active' | 'loading' | 'disabled' | 'success' | 'error';
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

// CSS Implementation
.brutal-button {
  /* Base Styles */
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: var(--brutal-border);
  cursor: pointer;
  transition: all 0.15s ease-out;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--brutal-space-2);
  
  /* NO border-radius unless absolutely necessary */
  border-radius: var(--brutal-radius-none);
}

/* Button Variants */
.brutal-button--primary {
  background-color: var(--brutal-red);
  border-color: var(--brutal-black);
  color: var(--brutal-white);
  box-shadow: var(--brutal-shadow-md);
}

.brutal-button--primary:hover {
  transform: translateY(-3px);
  box-shadow: var(--brutal-shadow-lg);
}

.brutal-button--primary:active {
  transform: translateY(1px);
  box-shadow: var(--brutal-shadow-sm);
}

.brutal-button--secondary {
  background-color: var(--brutal-white);
  border-color: var(--brutal-black);
  color: var(--brutal-black);
  box-shadow: var(--brutal-shadow-md);
}

.brutal-button--ghost {
  background-color: transparent;
  border-color: var(--brutal-black);
  color: var(--brutal-black);
  box-shadow: none;
}

.brutal-button--ghost:hover {
  background-color: var(--brutal-black);
  color: var(--brutal-white);
}

/* Button Sizes */
.brutal-button--small {
  padding: var(--brutal-space-2) var(--brutal-space-4);
  font-size: var(--brutal-text-sm);
  min-height: 2rem;
}

.brutal-button--medium {
  padding: var(--brutal-space-3) var(--brutal-space-6);
  font-size: var(--brutal-text-base);
  min-height: var(--brutal-touch-target);
}

.brutal-button--large {
  padding: var(--brutal-space-4) var(--brutal-space-8);
  font-size: var(--brutal-text-lg);
  min-height: var(--brutal-touch-large);
}

/* Loading State */
.brutal-button--loading {
  position: relative;
  color: transparent;
}

.brutal-button--loading::after {
  content: '';
  position: absolute;
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--brutal-white);
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: brutal-spin 1s linear infinite;
}

@keyframes brutal-spin {
  to { transform: rotate(360deg); }
}
```

### **Brutal Input System**
```typescript
// Input Component Specification
interface BrutalInputProps {
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  label?: string;
  error?: string;
  success?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
}

// CSS Implementation
.brutal-input {
  /* Base Styles */
  font-family: var(--brutal-font-primary);
  font-size: var(--brutal-text-base);
  padding: var(--brutal-space-3) var(--brutal-space-4);
  border: var(--brutal-border);
  background-color: var(--brutal-white);
  color: var(--brutal-black);
  min-height: var(--brutal-touch-target);
  width: 100%;
  transition: all 0.15s ease-out;
  
  /* NO border-radius */
  border-radius: var(--brutal-radius-none);
}

.brutal-input:focus {
  outline: none;
  border-color: var(--brutal-red);
  border-width: var(--brutal-border-thick);
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
}

.brutal-input--error {
  border-color: var(--brutal-error);
  background-color: rgba(239, 68, 68, 0.05);
}

.brutal-input--success {
  border-color: var(--brutal-success);
  background-color: rgba(16, 185, 129, 0.05);
}

.brutal-input--disabled {
  background-color: var(--brutal-gray-100);
  color: var(--brutal-gray-500);
  cursor: not-allowed;
}

/* Label Styles */
.brutal-label {
  font-family: var(--brutal-font-primary);
  font-weight: var(--brutal-weight-medium);
  font-size: var(--brutal-text-sm);
  color: var(--brutal-black);
  margin-bottom: var(--brutal-space-2);
  display: block;
}

/* Error Message */
.brutal-error-message {
  font-family: var(--brutal-font-primary);
  font-size: var(--brutal-text-xs);
  color: var(--brutal-error);
  margin-top: var(--brutal-space-1);
  font-weight: var(--brutal-weight-medium);
}

/* Success Message */
.brutal-success-message {
  font-family: var(--brutal-font-primary);
  font-size: var(--brutal-text-xs);
  color: var(--brutal-success);
  margin-top: var(--brutal-space-1);
  font-weight: var(--brutal-weight-medium);
}
```

### **Brutal Card System**
```typescript
// Card Component Specification
interface BrutalCardProps {
  variant?: 'default' | 'elevated' | 'outlined';
  interactive?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  padding?: 'small' | 'medium' | 'large';
  className?: string;
}

// CSS Implementation
.brutal-card {
  /* Base Styles */
  background-color: var(--brutal-white);
  border: var(--brutal-border);
  box-shadow: var(--brutal-shadow-md);
  transition: all 0.2s ease-out;
  
  /* NO border-radius */
  border-radius: var(--brutal-radius-none);
}

.brutal-card--elevated {
  box-shadow: var(--brutal-shadow-lg);
}

.brutal-card--outlined {
  border: var(--brutal-border-thick);
  box-shadow: none;
}

.brutal-card--interactive {
  cursor: pointer;
}

.brutal-card--interactive:hover {
  transform: translateY(-4px);
  box-shadow: var(--brutal-shadow-xl);
}

.brutal-card--interactive:active {
  transform: translateY(1px);
  box-shadow: var(--brutal-shadow-sm);
}

/* Card Padding */
.brutal-card--padding-small {
  padding: var(--brutal-space-4);
}

.brutal-card--padding-medium {
  padding: var(--brutal-space-6);
}

.brutal-card--padding-large {
  padding: var(--brutal-space-8);
}
```

---

## 🎭 **ANIMATION SPECIFICATIONS**

### **Brutal Easing Functions**
```css
/* Custom Easing Functions - NO SOFT CURVES */
:root {
  --brutal-ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --brutal-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
  --brutal-ease-in: cubic-bezier(0.42, 0, 1, 1);
  --brutal-linear: cubic-bezier(0, 0, 1, 1);
  
  /* Animation Durations */
  --brutal-duration-fast: 100ms;
  --brutal-duration-normal: 200ms;
  --brutal-duration-slow: 300ms;
  --brutal-duration-slower: 500ms;
}

/* Animation Classes */
.brutal-transition {
  transition: all var(--brutal-duration-normal) var(--brutal-ease-out);
}

.brutal-transform {
  transform-origin: center;
  backface-visibility: hidden;
  will-change: transform;
}

/* Hover Animations */
.brutal-hover-lift {
  transition: transform var(--brutal-duration-normal) var(--brutal-ease-out),
              box-shadow var(--brutal-duration-normal) var(--brutal-ease-out);
}

.brutal-hover-lift:hover {
  transform: translateY(-3px);
}

/* Press Animations */
.brutal-press {
  transition: transform var(--brutal-duration-fast) var(--brutal-ease-in);
}

.brutal-press:active {
  transform: scale(0.98);
}

/* Loading Animations */
@keyframes brutal-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.brutal-loading {
  animation: brutal-pulse var(--brutal-duration-slower) var(--brutal-linear) infinite;
}

/* Success Animation */
@keyframes brutal-success-flash {
  0% { background-color: var(--brutal-success); }
  100% { background-color: transparent; }
}

.brutal-success-flash {
  animation: brutal-success-flash var(--brutal-duration-slow) var(--brutal-ease-out);
}

/* Error Animation */
@keyframes brutal-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

.brutal-error-shake {
  animation: brutal-shake var(--brutal-duration-slow) var(--brutal-ease-out);
}
```

### **Performance Optimization**
```css
/* GPU Acceleration */
.brutal-gpu-accelerated {
  transform: translateZ(0);
  will-change: transform, opacity;
}

/* Reduce Motion Support */
@media (prefers-reduced-motion: reduce) {
  .brutal-transition,
  .brutal-hover-lift,
  .brutal-press {
    transition: none;
  }
  
  .brutal-loading,
  .brutal-success-flash,
  .brutal-error-shake {
    animation: none;
  }
}

/* High Refresh Rate Support */
@media (update: fast) and (min-resolution: 120dpi) {
  .brutal-transition {
    transition-duration: calc(var(--brutal-duration-normal) * 0.8);
  }
}
```

---

## 📱 **RESPONSIVE SPECIFICATIONS**

### **Breakpoint System**
```css
/* Breakpoint Variables */
:root {
  --brutal-breakpoint-sm: 375px;   /* Mobile */
  --brutal-breakpoint-md: 768px;   /* Tablet */
  --brutal-breakpoint-lg: 1024px;  /* Desktop */
  --brutal-breakpoint-xl: 1200px;  /* Large Desktop */
}

/* Media Query Mixins */
@media (max-width: 767px) {
  /* Mobile Styles */
  .brutal-button {
    width: 100%;
    justify-content: center;
  }
  
  .brutal-card {
    margin: var(--brutal-space-4);
  }
  
  .brutal-text-responsive {
    font-size: var(--brutal-text-base);
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  /* Tablet Styles */
  .brutal-button--medium {
    min-width: 120px;
  }
  
  .brutal-card {
    margin: var(--brutal-space-6);
  }
  
  .brutal-text-responsive {
    font-size: var(--brutal-text-lg);
  }
}

@media (min-width: 1024px) {
  /* Desktop Styles */
  .brutal-button:hover {
    transform: translateY(-3px);
  }
  
  .brutal-card {
    margin: var(--brutal-space-8);
  }
  
  .brutal-text-responsive {
    font-size: var(--brutal-text-xl);
  }
}
```

### **Touch Optimization**
```css
/* Touch Target Optimization */
.brutal-touch-target {
  min-height: var(--brutal-touch-target);
  min-width: var(--brutal-touch-target);
  touch-action: manipulation;
}

.brutal-touch-large {
  min-height: var(--brutal-touch-large);
  min-width: var(--brutal-touch-large);
}

/* Touch Feedback */
@media (hover: none) and (pointer: coarse) {
  .brutal-button:active {
    transform: scale(0.95);
    transition: transform var(--brutal-duration-fast) var(--brutal-ease-in);
  }
  
  .brutal-card--interactive:active {
    transform: scale(0.98);
  }
}
```

---

## 🎯 **CONVERSION OPTIMIZATION TOKENS**

### **Psychology-Based Colors**
```css
/* Conversion-Optimized Color Usage */
:root {
  /* Urgency Colors */
  --brutal-urgent: var(--brutal-red);
  --brutal-urgent-bg: rgba(239, 68, 68, 0.1);
  
  /* Success Colors */
  --brutal-conversion-success: var(--brutal-success);
  --brutal-conversion-bg: rgba(16, 185, 129, 0.1);
  
  /* Warning Colors */
  --brutal-caution: var(--brutal-warning);
  --brutal-caution-bg: rgba(245, 158, 11, 0.1);
}

/* CTA Optimization */
.brutal-cta-primary {
  background-color: var(--brutal-red);
  color: var(--brutal-white);
  border: 3px solid var(--brutal-black);
  box-shadow: var(--brutal-shadow-lg);
  font-weight: var(--brutal-weight-black);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.brutal-cta-secondary {
  background-color: var(--brutal-black);
  color: var(--brutal-white);
  border: 3px solid var(--brutal-red);
}

/* Urgency Indicators */
.brutal-urgency {
  background-color: var(--brutal-urgent);
  color: var(--brutal-white);
  border: 2px solid var(--brutal-black);
  animation: brutal-pulse 2s infinite;
}

/* Social Proof Styling */
.brutal-social-proof {
  background-color: var(--brutal-white);
  border: var(--brutal-border);
  border-left: 4px solid var(--brutal-success);
  padding: var(--brutal-space-4);
}

/* Progress Indicators */
.brutal-progress {
  background-color: var(--brutal-gray-100);
  border: var(--brutal-border);
  height: 8px;
  overflow: hidden;
}

.brutal-progress-bar {
  background-color: var(--brutal-red);
  height: 100%;
  transition: width var(--brutal-duration-slow) var(--brutal-ease-out);
}
```

---

## 🛠️ **CLAUDE CODE GENERATION PATTERNS**

### **Component Generation Template**
```typescript
// Template for Claude Code component generation
interface ComponentGenerationSpec {
  name: string;
  variants: string[];
  states: string[];
  responsive: boolean;
  accessibility: boolean;
  animations: boolean;
  conversionOptimized: boolean;
}

// Example usage:
const buttonSpec: ComponentGenerationSpec = {
  name: "BrutalButton",
  variants: ["primary", "secondary", "ghost", "danger"],
  states: ["default", "hover", "active", "loading", "disabled", "success", "error"],
  responsive: true,
  accessibility: true,
  animations: true,
  conversionOptimized: true
};

// Claude Code Command:
"Generate React TypeScript component for BrutalButton with variants: primary, secondary, ghost, danger. Include states: default, hover, active, loading, disabled, success, error. Implement brutal design system with #EF4444 red, #000000 black, #FFFFFF white. Add 60fps animations, accessibility features, responsive behavior, and conversion optimization. Use hard shadows (4px 4px 0px), no border-radius, bold typography, and GPU-accelerated transforms."
```

### **Design System Automation**
```bash
# Claude Code Command for Complete Design System
"Generate complete brutal design system with:
- Color tokens: #EF4444 red, #000000 black, #FFFFFF white only
- Typography: system fonts, bold weights, uppercase CTAs
- Spacing: 8px base unit, 44px touch targets
- Shadows: hard drop shadows, no blur, 4px 4px 0px pattern
- Animations: sharp easing, 60fps performance, GPU acceleration
- Components: button, input, card, typography with all variants
- Responsive: mobile/tablet/desktop breakpoints
- Accessibility: WCAG 2.1 AA compliance built-in
- Conversion: psychology-based styling and interactions
Output as TypeScript React components with CSS modules"
```

---

**BRUTAL TRUTH**: This design system enforces uncompromising visual standards while providing Claude Code with the exact specifications needed for automated generation. Every token, component, and pattern serves the dual purpose of brutal aesthetic consistency and conversion optimization. The result is a systematic approach to design that eliminates subjective decisions and maximizes business impact through user action.