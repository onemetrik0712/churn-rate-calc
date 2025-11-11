/**
 * Churn Rate Calculator
 * Real-time calculation with comprehensive validation
 * Zero dependencies, vanilla JavaScript (ES6+)
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        INPUTS: {
            START: 'customers-start',
            NEW: 'customers-new',
            END: 'customers-end'
        },
        ELEMENTS: {
            ERROR: '.churn-calc-error',
            RESULT_VALUE: '#result-value',
            RESULT_DETAILS: '#result-details'
        },
        THRESHOLDS: {
            LOW: 5,        // < 5% = Low (green)
            MODERATE: 10   // 5-10% = Moderate (orange), > 10% = High (red)
        },
        CLASSES: {
            ERROR_VISIBLE: 'visible',
            NEGATIVE: 'negative',
            LOW: 'low',
            MODERATE: 'moderate',
            HIGH: 'high'
        }
    };

    // DOM Element References
    let elements = {};

    /**
     * Initialize DOM element references
     */
    function initElements() {
        elements = {
            startInput: document.getElementById(CONFIG.INPUTS.START),
            newInput: document.getElementById(CONFIG.INPUTS.NEW),
            endInput: document.getElementById(CONFIG.INPUTS.END),
            errorContainer: document.querySelector(CONFIG.ELEMENTS.ERROR),
            resultValue: document.querySelector(CONFIG.ELEMENTS.RESULT_VALUE),
            resultDetails: document.querySelector(CONFIG.ELEMENTS.RESULT_DETAILS)
        };

        // Verify all required elements exist
        const missingElements = Object.entries(elements)
            .filter(([key, element]) => !element)
            .map(([key]) => key);

        if (missingElements.length > 0) {
            console.error('Missing required elements:', missingElements);
            return false;
        }

        return true;
    }

    /**
     * Validate all input fields
     * @returns {Object} Validation result with valid flag, values, and error message
     */
    function validateInputs() {
        const startValue = elements.startInput.value.trim();
        const newValue = elements.newInput.value.trim();
        const endValue = elements.endInput.value.trim();

        // Check for empty fields
        if (!startValue || !newValue || !endValue) {
            return {
                valid: false,
                error: 'Please fill in all fields'
            };
        }

        // Parse values
        const start = parseFloat(startValue);
        const newCustomers = parseFloat(newValue);
        const end = parseFloat(endValue);

        // Check for valid numbers
        if (isNaN(start) || isNaN(newCustomers) || isNaN(end)) {
            return {
                valid: false,
                error: 'Please enter valid numbers'
            };
        }

        // Check for negative numbers
        if (start < 0 || newCustomers < 0 || end < 0) {
            return {
                valid: false,
                error: 'Values cannot be negative'
            };
        }

        // Check for whole numbers (customers should be integers)
        if (!Number.isInteger(start) || !Number.isInteger(newCustomers) || !Number.isInteger(end)) {
            return {
                valid: false,
                error: 'Please enter whole numbers only (no decimals)'
            };
        }

        // Check for division by zero
        if (start === 0) {
            return {
                valid: false,
                error: 'Customers at start must be greater than 0'
            };
        }

        return {
            valid: true,
            start: start,
            newCustomers: newCustomers,
            end: end
        };
    }

    /**
     * Calculate churn rate
     * @param {number} start - Customers at start of period
     * @param {number} newCustomers - New customers acquired
     * @param {number} end - Customers at end of period
     * @returns {Object} Calculation results
     */
    function calculateChurnRate(start, newCustomers, end) {
        // Calculate customers lost
        const customersLost = (start + newCustomers) - end;

        // Calculate churn rate percentage
        const churnRate = (customersLost / start) * 100;

        // Determine threshold category
        const threshold = getThreshold(churnRate);

        return {
            churnRate: churnRate,
            customersLost: customersLost,
            threshold: threshold,
            start: start,
            newCustomers: newCustomers,
            end: end
        };
    }

    /**
     * Determine threshold category based on churn rate
     * @param {number} rate - Churn rate percentage
     * @returns {string} Threshold category (negative, low, moderate, high)
     */
    function getThreshold(rate) {
        if (rate < 0) {
            return CONFIG.CLASSES.NEGATIVE; // Negative churn (growth)
        } else if (rate < CONFIG.THRESHOLDS.LOW) {
            return CONFIG.CLASSES.LOW; // Good
        } else if (rate < CONFIG.THRESHOLDS.MODERATE) {
            return CONFIG.CLASSES.MODERATE; // Warning
        } else {
            return CONFIG.CLASSES.HIGH; // Critical
        }
    }

    /**
     * Get human-readable description for threshold
     * @param {string} threshold - Threshold category
     * @returns {string} Description
     */
    function getThresholdDescription(threshold) {
        const descriptions = {
            [CONFIG.CLASSES.NEGATIVE]: 'Excellent! Negative churn indicates growth',
            [CONFIG.CLASSES.LOW]: 'Good! Churn rate is below 5%',
            [CONFIG.CLASSES.MODERATE]: 'Moderate churn rate (5-10%)',
            [CONFIG.CLASSES.HIGH]: 'High churn rate - action recommended'
        };
        return descriptions[threshold] || '';
    }

    /**
     * Format number with commas for thousands
     * @param {number} num - Number to format
     * @returns {string} Formatted number
     */
    function formatNumber(num) {
        return Math.abs(num).toLocaleString('en-US');
    }

    /**
     * Update result display with calculation
     * @param {Object} result - Calculation results
     */
    function updateResult(result) {
        const { churnRate, customersLost, threshold } = result;

        // Format the churn rate
        const formattedRate = churnRate.toFixed(2) + '%';

        // Update result value
        elements.resultValue.textContent = formattedRate;

        // Remove all threshold classes
        elements.resultValue.classList.remove(
            CONFIG.CLASSES.NEGATIVE,
            CONFIG.CLASSES.LOW,
            CONFIG.CLASSES.MODERATE,
            CONFIG.CLASSES.HIGH
        );

        // Add appropriate threshold class
        elements.resultValue.classList.add(threshold);

        // Update result details
        const lostOrGained = customersLost >= 0 ? 'lost' : 'gained';
        const customerWord = Math.abs(customersLost) === 1 ? 'customer' : 'customers';
        const thresholdDesc = getThresholdDescription(threshold);

        elements.resultDetails.innerHTML = `
            <strong>${formatNumber(customersLost)} ${customerWord} ${lostOrGained}</strong> during period<br>
            <span style="font-size: 0.9em; margin-top: 4px; display: inline-block;">${thresholdDesc}</span>
        `;

        // Update ARIA label for screen readers
        elements.resultValue.setAttribute('aria-label',
            `Churn rate is ${formattedRate}. ${formatNumber(customersLost)} ${customerWord} ${lostOrGained}. ${thresholdDesc}`
        );
    }

    /**
     * Clear result display
     */
    function clearResult() {
        elements.resultValue.textContent = '—';
        elements.resultDetails.innerHTML = '';
        elements.resultValue.classList.remove(
            CONFIG.CLASSES.NEGATIVE,
            CONFIG.CLASSES.LOW,
            CONFIG.CLASSES.MODERATE,
            CONFIG.CLASSES.HIGH
        );
        elements.resultValue.removeAttribute('aria-label');
    }

    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    function showError(message) {
        elements.errorContainer.textContent = message;
        elements.errorContainer.classList.add(CONFIG.CLASSES.ERROR_VISIBLE);
        clearResult();
    }

    /**
     * Clear error message
     */
    function clearError() {
        elements.errorContainer.textContent = '';
        elements.errorContainer.classList.remove(CONFIG.CLASSES.ERROR_VISIBLE);
    }

    /**
     * Handle input change event
     * Validates inputs and calculates result in real-time
     */
    function handleInputChange() {
        // Clear previous error
        clearError();

        // Validate inputs
        const validation = validateInputs();

        if (!validation.valid) {
            // Show error if validation fails
            showError(validation.error);
            return;
        }

        // Calculate churn rate
        const result = calculateChurnRate(
            validation.start,
            validation.newCustomers,
            validation.end
        );

        // Update result display
        updateResult(result);
    }

    /**
     * Initialize event listeners
     */
    function initEventListeners() {
        const inputs = [
            elements.startInput,
            elements.newInput,
            elements.endInput
        ];

        inputs.forEach(input => {
            // Real-time calculation on input
            input.addEventListener('input', handleInputChange);

            // Validate on blur for better UX
            input.addEventListener('blur', handleInputChange);

            // Prevent form submission on Enter key
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    input.blur(); // Trigger blur validation
                }
            });
        });
    }

    /**
     * Initialize the calculator
     */
    function init() {
        // Initialize DOM elements
        if (!initElements()) {
            console.error('Failed to initialize Churn Rate Calculator: Missing required DOM elements');
            return;
        }

        // Set up event listeners
        initEventListeners();

        // Log successful initialization
        console.log('Churn Rate Calculator initialized successfully');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOM is already loaded
        init();
    }

})();
