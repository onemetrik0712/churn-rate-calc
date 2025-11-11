# Churn Rate Calculator

A simple, self-contained, embeddable Churn Rate Calculator widget built with vanilla HTML, CSS, and JavaScript. Perfect for websites, blogs, and especially WordPress installations.

![Churn Rate Calculator](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Accessibility](https://img.shields.io/badge/WCAG-2.1%20AA-blue) ![Responsive](https://img.shields.io/badge/responsive-mobile%20%7C%20tablet%20%7C%20desktop-orange)

## Overview

The Churn Rate Calculator helps businesses measure customer retention by calculating the percentage of customers lost during a specific period. This tool features real-time calculation, comprehensive validation, and color-coded results for quick interpretation.

## Features

- **Real-time Calculation** - Results update as you type
- **Comprehensive Validation** - Prevents invalid inputs (negative numbers, decimals, empty fields)
- **Color-Coded Results** - Visual indicators for different churn levels:
  - **Blue (Negative)** - Negative churn (growth exceeding new acquisitions)
  - **Green (Low)** - Under 5% churn rate
  - **Orange (Moderate)** - 5-10% churn rate
  - **Red (High)** - Over 10% churn rate
- **Zero Dependencies** - Pure vanilla JavaScript, no frameworks or libraries
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **WordPress Ready** - Single-file embed version included
- **Accessibility Compliant** - WCAG 2.1 AA standards with ARIA labels
- **Light Minimalistic Theme** - Clean, professional design
- **Touch-Friendly** - Minimum 48px touch targets for mobile

## Formula

**Churn Rate Calculation:**

```
Customers Lost = (Customers at Start + New Customers) - Customers at End
Churn Rate (%) = (Customers Lost / Customers at Start) × 100
```

**Example:**
- Customers at Start: 1000
- New Customers Acquired: 150
- Customers at End: 980

```
Customers Lost = (1000 + 150) - 980 = 170
Churn Rate = (170 / 1000) × 100 = 17.00%
```

## Files

```
churn-rate-calc/
├── index.html              # Standalone demo page
├── styles.css              # Scoped styles with light theme
├── script.js               # Calculation engine (IIFE wrapped)
├── wordpress-embed.html    # Single-file WordPress version
└── README.md               # This file
```

## Installation

### Method 1: Standard Website Embed

1. Copy the three core files to your website:
   - `index.html` (or integrate into your existing page)
   - `styles.css`
   - `script.js`

2. Add to your HTML:

```html
<link rel="stylesheet" href="path/to/styles.css">

<!-- Calculator markup -->
<div class="churn-calc-container" role="main">
    <!-- Copy the calculator HTML from index.html -->
</div>

<script src="path/to/script.js"></script>
```

### Method 2: WordPress Custom HTML Block

**This is the easiest method for WordPress users!**

1. Open `wordpress-embed.html` in a text editor
2. Copy the **entire file contents**
3. In WordPress, add a **Custom HTML** block to your page/post
4. Paste the code
5. Publish/Update your page

**That's it!** The calculator is fully self-contained with inline CSS and JavaScript.

### Method 3: Direct File Integration

Include the files directly in your project and reference them:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Your page content -->

    <div class="churn-calc-container">
        <!-- Calculator HTML here -->
    </div>

    <script src="script.js"></script>
</body>
</html>
```

## Usage

1. **Enter Customer Data:**
   - **Customers at Start** - Total customers at beginning of period
   - **New Customers Acquired** - Customers gained during period
   - **Customers at End** - Total customers at end of period

2. **View Results:**
   - Churn rate is calculated and displayed in real-time
   - Color indicates severity (blue/green/orange/red)
   - Customer loss details shown below percentage

3. **Interpret Results:**
   - **Negative churn** (blue) - Excellent! More retention than new customers
   - **Low churn** (green) - Under 5%, healthy retention
   - **Moderate churn** (orange) - 5-10%, monitor closely
   - **High churn** (red) - Over 10%, action needed

## Example Scenarios

### Scenario 1: Standard Churn (High)
```
Customers at Start: 1000
New Customers: 150
Customers at End: 980

Result: 17.00% (High - Red)
170 customers lost
```

### Scenario 2: Low Churn (Good)
```
Customers at Start: 500
New Customers: 50
Customers at End: 530

Result: 4.00% (Low - Green)
20 customers lost
```

### Scenario 3: Negative Churn (Excellent)
```
Customers at Start: 600
New Customers: 150
Customers at End: 780

Result: -5.00% (Negative - Blue)
30 customers gained (beyond new acquisitions)
```

### Scenario 4: Moderate Churn (Warning)
```
Customers at Start: 800
New Customers: 100
Customers at End: 830

Result: 8.75% (Moderate - Orange)
70 customers lost
```

## Customization

### Changing Colors

Edit the CSS custom properties in `styles.css`:

```css
:root {
    --churn-bg-white: #ffffff;
    --churn-accent-blue: #4a90e2;
    --churn-success-green: #28a745;
    --churn-warning-orange: #fd7e14;
    --churn-error-red: #dc3545;
    /* ... other colors */
}
```

### Adjusting Thresholds

Edit the threshold values in `script.js`:

```javascript
const CONFIG = {
    THRESHOLDS: {
        LOW: 5,        // Change from 5 to your preferred value
        MODERATE: 10   // Change from 10 to your preferred value
    }
};
```

### Changing Size

Adjust the max-width in `styles.css`:

```css
.churn-calc-container {
    max-width: 680px; /* Change to your preferred width */
}
```

### Modifying Input Fields

To add additional fields or modify existing ones, update:
1. HTML structure in `index.html`
2. Validation logic in `script.js` (`validateInputs()` function)
3. Calculation logic in `script.js` (`calculateChurnRate()` function)

## Validation Rules

The calculator enforces these validation rules:

- ✅ All fields are required
- ✅ Only whole numbers (integers) allowed
- ✅ No negative values accepted
- ✅ Customers at start must be greater than 0 (prevents division by zero)
- ✅ Real-time validation on input and blur events

## Accessibility Features

- **Semantic HTML5** - Proper use of `<form>`, `<label>`, `<input>` elements
- **ARIA Labels** - All interactive elements have descriptive labels
- **ARIA Live Regions** - Results and errors announced to screen readers
- **Keyboard Navigation** - Full support for keyboard-only users
- **Focus Visible** - Clear focus indicators for keyboard navigation
- **Touch Targets** - Minimum 48px height for mobile accessibility
- **Screen Reader Friendly** - Comprehensive `aria-describedby` associations
- **Reduced Motion** - Respects `prefers-reduced-motion` user preference
- **High Contrast** - Enhanced borders in high contrast mode

## Browser Support

Tested and working on:

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile Safari (iOS 14+)
- ✅ Chrome Mobile (Android 10+)

**Note:** Uses modern JavaScript (ES6+). For older browsers, consider transpiling with Babel.

## Responsive Breakpoints

- **Mobile** (< 768px) - Stacked layout, full-width inputs
- **Tablet** (768px - 1023px) - Optimized spacing, 600px max-width
- **Desktop** (1024px+) - Enhanced hover states, 680px max-width

## Technical Details

### Performance
- **No external dependencies** - Zero network requests for libraries
- **Lightweight** - ~15KB total (uncompressed)
- **Fast initialization** - Instant load and interaction
- **IIFE wrapped** - No global scope pollution

### Security
- **Input sanitization** - All inputs validated and parsed
- **No eval()** - Safe JavaScript execution
- **XSS prevention** - No direct HTML injection from user input

### Code Quality
- **ES6+ JavaScript** - Modern, maintainable code
- **CSS Custom Properties** - Easy theme customization
- **Semantic naming** - Clear, descriptive class names
- **Well-commented** - Inline documentation throughout

## WordPress Integration Notes

The `wordpress-embed.html` file is specifically designed for WordPress:

- **Scoped CSS** - All styles prefixed with `#churn-rate-calculator-embed`
- **No conflicts** - Won't interfere with theme styles
- **Unique IDs** - All element IDs suffixed with `-embed`
- **Self-contained** - Inline CSS and JavaScript
- **Copy-paste ready** - Works in Custom HTML block without modification

## Local Testing

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Test the calculator with various inputs
4. Verify responsive design by resizing browser window

**No build process required!** Just open the HTML file.

## Troubleshooting

### Calculator not working in WordPress
- Ensure you're using a **Custom HTML** block (not "Code" or "Paragraph")
- Check that the entire `wordpress-embed.html` content was copied
- Verify your WordPress theme allows custom JavaScript

### Results not displaying
- Check browser console for JavaScript errors
- Verify all input fields have values
- Ensure values are whole numbers (no decimals)

### Styling conflicts
- All classes are prefixed with `churn-calc-` to avoid conflicts
- WordPress embed uses scoped ID `#churn-rate-calculator-embed`
- If conflicts persist, increase CSS specificity

### Validation errors
- Customers at start must be > 0
- All values must be whole numbers (integers)
- No negative values allowed
- All fields required

## Future Enhancements

Potential features for future versions:

- [ ] Period selector (monthly, quarterly, yearly)
- [ ] Historical data tracking
- [ ] Chart visualization
- [ ] Export results to PDF/CSV
- [ ] Multiple currency support
- [ ] Comparison with industry benchmarks
- [ ] Dark mode toggle

## Contributing

Contributions are welcome! Please ensure:

1. Code follows existing style conventions
2. All features are tested across browsers
3. Accessibility standards maintained
4. Documentation updated

## License

MIT License - Free to use, modify, and distribute.

## Credits

Built with ❤️ using vanilla HTML, CSS, and JavaScript.

No frameworks harmed in the making of this calculator.

## Support

For issues, questions, or feature requests, please open an issue on the repository.

---

**Version:** 1.0.0
**Last Updated:** 2025-11-11
**Compatibility:** Modern browsers (ES6+)
