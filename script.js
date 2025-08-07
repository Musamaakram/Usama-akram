document.addEventListener('DOMContentLoaded', () => {
    const mortgageForm = document.getElementById('mortgage-form');
    const resultDiv = document.getElementById('result');

    mortgageForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get user input
        const loanAmount = parseFloat(document.getElementById('loan-amount').value);
        const interestRate = parseFloat(document.getElementById('interest-rate').value);
        const loanTerm = parseFloat(document.getElementById('loan-term').value);

        // Basic validation
        if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm) || loanAmount <= 0 || interestRate <= 0 || loanTerm <= 0) {
            resultDiv.innerHTML = '<h2>Please enter valid numbers</h2>';
            return;
        }

        // Calculate mortgage
        const monthlyInterestRate = (interestRate / 100) / 12;
        const numberOfPayments = loanTerm * 12;

        const monthlyPayment = loanAmount * (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

        // Display result
        if (isFinite(monthlyPayment)) {
            resultDiv.innerHTML = `<h2>Monthly Payment:</h2><p>$${monthlyPayment.toFixed(2)}</p>`;
        } else {
            resultDiv.innerHTML = '<h2>Could not calculate payment. Please check your inputs.</h2>';
        }
    });
});
