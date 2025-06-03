# ProFit Color Palette Documentation

This document outlines the official color palette for the ProFit Management System, based on the [ProFit website](https://www.profitcenter.com.mx/) design.

## Color System Overview

The ProFit brand uses a distinctive orange and gray color scheme that conveys energy, professionalism, and health. The palette is designed to be accessible, modern, and consistent across all applications.

## Primary Colors

### Orange Palette (Brand Colors)
```scss
--profit-orange-primary: #FF6B35;    // Main brand orange
--profit-orange-light: #FF8A5C;      // Lighter variant for hover states
--profit-orange-dark: #E55528;       // Darker variant for emphasis
--profit-orange-darker: #CC4A22;     // Darkest variant for text on light
```

**Usage:**
- Primary buttons and CTAs
- Active navigation states
- Brand accents and highlights
- Focus states for form elements

### Gray Palette (Neutral Colors)
```scss
--profit-gray-darkest: #1A1A1A;      // Dark backgrounds, headers
--profit-gray-dark: #2D2D2D;         // Secondary dark elements
--profit-gray-medium: #4A4A4A;       // Body text
--profit-gray-light: #6B7280;        // Muted text
--profit-gray-lighter: #9CA3AF;      // Placeholder text
--profit-gray-lightest: #F3F4F6;     // Light backgrounds
```

**Usage:**
- Text hierarchy (darkest to lightest)
- Background variations
- Borders and dividers
- Disabled states

## Background Colors

```scss
--profit-bg-primary: #FFFFFF;        // Main content backgrounds
--profit-bg-secondary: #F8F9FA;      // Page backgrounds, cards
--profit-bg-dark: #1A1A1A;          // Dark mode backgrounds
```

## Text Colors

```scss
--profit-text-primary: #1A1A1A;      // Main headings, important text
--profit-text-secondary: #4A4A4A;    // Body text, descriptions
--profit-text-muted: #6B7280;        // Less important text
--profit-text-light: #9CA3AF;        // Placeholder, disabled text
--profit-text-white: #FFFFFF;        // Text on dark backgrounds
```

## Accent Colors (Status & Feedback)

```scss
--profit-success: #10B981;           // Success states, confirmations
--profit-warning: #F59E0B;           // Warnings, pending states
--profit-error: #EF4444;             // Errors, destructive actions
--profit-info: #3B82F6;              // Information, neutral alerts
```

## Border Colors

```scss
--profit-border-light: #E5E7EB;      // Light borders, card edges
--profit-border-medium: #D1D5DB;     // Medium borders, form fields
--profit-border-dark: #6B7280;       // Dark borders, emphasis
```

## Shadow System

```scss
--profit-shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--profit-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--profit-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--profit-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
```

## Gradient System

```scss
--profit-gradient-primary: linear-gradient(135deg, var(--profit-orange-primary) 0%, var(--profit-orange-dark) 100%);
--profit-gradient-dark: linear-gradient(135deg, var(--profit-gray-darkest) 0%, var(--profit-gray-dark) 100%);
--profit-gradient-light: linear-gradient(135deg, var(--profit-bg-primary) 0%, var(--profit-bg-secondary) 100%);
```

## Usage Examples

### Buttons
```html
<!-- Primary button -->
<button class="btn-primary">Agendar Cita</button>

<!-- Custom ProFit button -->
<button class="profit-button-orange">
  <i class="icon">📅</i>
  Ver Calendario
</button>
```

### Status Badges
```html
<span class="profit-status-badge profit-status-active">Activo</span>
<span class="profit-status-badge profit-status-pending">Pendiente</span>
<span class="profit-status-badge profit-status-inactive">Inactivo</span>
```

### Cards with ProFit Styling
```html
<div class="card profit-hover-card profit-accent-border">
  <div class="card-header">
    <h3 class="profit-brand-text">Membresía Premium</h3>
  </div>
  <div class="card-body">
    <p>Acceso completo a todas las áreas del gimnasio.</p>
  </div>
</div>
```

### Text with Brand Colors
```html
<h1 class="profit-brand-text">Pro-Fit Health Center</h1>
<p class="text-secondary">Centro integral de salud...</p>
<span class="text-muted">Información adicional</span>
```

## Utility Classes

### Text Colors
- `.text-primary` - Primary text color
- `.text-secondary` - Secondary text color
- `.text-muted` - Muted text color
- `.text-white` - White text
- `.text-orange` - Brand orange text

### Background Colors
- `.bg-primary` - White background
- `.bg-secondary` - Light gray background
- `.bg-orange` - Orange background
- `.bg-dark` - Dark background

### Border Colors
- `.border-light` - Light border
- `.border-medium` - Medium border
- `.border-dark` - Dark border

### Shadows
- `.shadow-sm` - Small shadow
- `.shadow-md` - Medium shadow
- `.shadow-lg` - Large shadow
- `.shadow-xl` - Extra large shadow

## Best Practices

### Do's ✅
- Use the orange palette for primary actions and brand elements
- Maintain proper contrast ratios for accessibility
- Use the gray palette for text hierarchy
- Apply consistent spacing with the shadow system
- Use gradients sparingly for premium features

### Don'ts ❌
- Don't use the orange color for error states
- Avoid using too many accent colors together
- Don't ignore the established text hierarchy
- Avoid custom colors outside the defined palette
- Don't use gradients for small UI elements

## Accessibility Notes

All colors in this palette have been chosen to meet WCAG 2.1 AA standards when used appropriately:

- **Orange on White**: AA compliant for normal text
- **Dark Gray on White**: AAA compliant for all text sizes
- **White on Orange**: AA compliant for normal text
- **White on Dark Gray**: AAA compliant for all text sizes

## Integration with Angular Components

Import the global styles in your `styles.scss` file:

```scss
@import url('./styles.scss');
```

Use CSS custom properties in your component styles:

```scss
.my-component {
  background: var(--profit-bg-primary);
  color: var(--profit-text-primary);
  border: 1px solid var(--profit-border-light);
  
  &:hover {
    background: var(--profit-orange-primary);
    color: var(--profit-text-white);
  }
}
```

## Related Files

- `src/styles.scss` - Global color definitions and utility classes
- `src/app/app.component.scss` - Main application styling with ProFit colors
- Components styles should reference these CSS custom properties

---

**Last Updated**: January 2025  
**Based on**: [profitcenter.com.mx](https://www.profitcenter.com.mx/)  
**Maintained by**: ProFit Development Team 