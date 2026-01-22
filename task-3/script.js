/* ==========================================
   TEMPERATURE CONVERTER - JAVASCRIPT LOGIC
   ========================================== */

// Get DOM elements
const temperatureInput = document.getElementById('temperature');
const inputUnitRadios = document.querySelectorAll('input[name="inputUnit"]');
const outputUnitRadios = document.querySelectorAll('input[name="outputUnit"]');
const convertBtn = document.getElementById('convertBtn');
const inputDisplay = document.getElementById('inputDisplay');
const outputDisplay = document.getElementById('outputDisplay');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Array to store conversion history
let conversionHistory = [];

/* ==========================================
   CONVERSION FUNCTIONS
   ========================================== */

/**
 * Converts temperature from one unit to another
 * @param {number} value - Temperature value to convert
 * @param {string} fromUnit - Source unit (celsius, fahrenheit, kelvin)
 * @param {string} toUnit - Target unit (celsius, fahrenheit, kelvin)
 * @returns {number} - Converted temperature value
 */
function convertTemperature(value, fromUnit, toUnit) {
    // First, convert everything to Celsius as a base unit
    let celsius;

    switch(fromUnit) {
        case 'celsius':
            celsius = value;
            break;
        case 'fahrenheit':
            // Formula: C = (F - 32) × 5/9
            celsius = (value - 32) * (5 / 9);
            break;
        case 'kelvin':
            // Formula: C = K - 273.15
            celsius = value - 273.15;
            break;
        default:
            return null;
    }

    // Convert from Celsius to target unit
    let result;
    switch(toUnit) {
        case 'celsius':
            result = celsius;
            break;
        case 'fahrenheit':
            // Formula: F = C × 9/5 + 32
            result = (celsius * 9 / 5) + 32;
            break;
        case 'kelvin':
            // Formula: K = C + 273.15
            result = celsius + 273.15;
            break;
        default:
            return null;
    }

    // Return result rounded to 2 decimal places
    return Math.round(result * 100) / 100;
}

/**
 * Gets the symbol for a temperature unit
 * @param {string} unit - Unit name
 * @returns {string} - Unit symbol
 */
function getUnitSymbol(unit) {
    const symbols = {
        'celsius': '°C',
        'fahrenheit': '°F',
        'kelvin': 'K'
    };
    return symbols[unit] || '';
}

/**
 * Gets a friendly name for a temperature unit
 * @param {string} unit - Unit name
 * @returns {string} - Friendly unit name
 */
function getUnitName(unit) {
    const names = {
        'celsius': 'Celsius',
        'fahrenheit': 'Fahrenheit',
        'kelvin': 'Kelvin'
    };
    return names[unit] || '';
}

/* ==========================================
   HISTORY MANAGEMENT FUNCTIONS
   ========================================== */

/**
 * Adds a conversion to the history
 * @param {string} input - Input value with unit
 * @param {string} output - Output value with unit
 */
function addToHistory(input, output) {
    const historyItem = {
        timestamp: new Date().toLocaleTimeString(),
        conversion: `${input} → ${output}`
    };

    // Add to beginning of array
    conversionHistory.unshift(historyItem);

    // Keep only last 10 items
    if (conversionHistory.length > 10) {
        conversionHistory.pop();
    }

    // Save to localStorage
    saveHistory();

    // Update display
    displayHistory();
}

/**
 * Saves history to browser's localStorage
 */
function saveHistory() {
    localStorage.setItem('temperatureHistory', JSON.stringify(conversionHistory));
}

/**
 * Loads history from browser's localStorage
 */
function loadHistory() {
    const saved = localStorage.getItem('temperatureHistory');
    if (saved) {
        conversionHistory = JSON.parse(saved);
        displayHistory();
    }
}

/**
 * Displays conversion history in the UI
 */
function displayHistory() {
    if (conversionHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No conversions yet</p>';
        return;
    }

    historyList.innerHTML = '';
    conversionHistory.forEach((item) => {
        const historyItemEl = document.createElement('div');
        historyItemEl.className = 'history-item';
        historyItemEl.textContent = `${item.timestamp}: ${item.conversion}`;
        historyList.appendChild(historyItemEl);
    });
}

/**
 * Clears all history
 */
function clearHistory() {
    conversionHistory = [];
    saveHistory();
    displayHistory();
}

/* ==========================================
   MAIN CONVERSION HANDLER
   ========================================== */

/**
 * Handles the conversion process
 */
function handleConvert() {
    // Get input value
    const inputValue = parseFloat(temperatureInput.value);

    // Validate input
    if (isNaN(inputValue) || temperatureInput.value.trim() === '') {
        alert('Please enter a valid number');
        outputDisplay.textContent = '-';
        inputDisplay.textContent = '-';
        return;
    }

    // Get selected units
    const inputUnit = document.querySelector('input[name="inputUnit"]:checked').value;
    const outputUnit = document.querySelector('input[name="outputUnit"]:checked').value;

    // Perform conversion
    const result = convertTemperature(inputValue, inputUnit, outputUnit);

    // Display results
    inputDisplay.textContent = `${inputValue} ${getUnitSymbol(inputUnit)}`;
    outputDisplay.textContent = `${result} ${getUnitSymbol(outputUnit)}`;

    // Add to history
    addToHistory(
        `${inputValue} ${getUnitSymbol(inputUnit)}`,
        `${result} ${getUnitSymbol(outputUnit)}`
    );
}

/* ==========================================
   EVENT LISTENERS
   ========================================== */

// Convert button click
convertBtn.addEventListener('click', handleConvert);

// Enter key in input field
temperatureInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleConvert();
    }
});

// Clear history button
clearHistoryBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the conversion history?')) {
        clearHistory();
    }
});

/* ==========================================
   INITIALIZATION
   ========================================== */

// Load history when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
    // Set focus on input field
    temperatureInput.focus();
});
