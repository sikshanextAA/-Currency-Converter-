// --- Get HTML Elements ---
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const convertButton = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');

// --- Exchange Rates Data ---
// Note: These are simplified, hard-coded rates for demonstration.
// In a real app, you would get these from an API.
// Rates are based on 1 USD. (e.g., 1 USD = 0.92 EUR)
const rates = {
    USD: 1,      // Base currency
    EUR: 0.92,   // 1 USD = 0.92 Euro
    GBP: 0.79,   // 1 USD = 0.79 British Pound
    INR: 83.31,  // 1 USD = 83.31 Indian Rupee
    JPY: 147.80  // 1 USD = 147.80 Japanese Yen
};

// --- Event Listener ---
// Run the convertCurrency function when the button is clicked.
convertButton.addEventListener('click', convertCurrency);

// --- Main Function ---
function convertCurrency() {
    // 1. Get user input values
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    // 2. Validate the amount
    if (isNaN(amount) || amount <= 0) {
        resultDiv.textContent = 'Please enter a valid amount.';
        resultDiv.style.color = 'red';
        return;
    }
    
    // 3. Perform the conversion
    // First, convert the 'from' amount to the base currency (USD).
    const amountInUsd = amount / rates[fromCurrency];
    
    // Then, convert the USD amount to the 'to' currency.
    const convertedAmount = amountInUsd * rates[toCurrency];

    // 4. Display the result
    // .toFixed(2) formats the number to 2 decimal places.
    resultDiv.textContent = `${amount.toFixed(2)} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
    resultDiv.style.color = '#007bff'; // Set color back to blue
}

// Optional: Automatically convert when the page loads for the first time
convertCurrency();