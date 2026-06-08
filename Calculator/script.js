const input = document.getElementById('inputbox');
const buttons = document.querySelectorAll('button');

let expression = '';
const operatorPattern = /[+\-*/%.]$/;

function updateDisplay(value) {
    input.value = value || '';
}

function appendOperator(operator) {
    if (!expression) {
        if (operator === '-') {
            expression = '-';
            updateDisplay(expression);
        }
        return;
    }

    if (operatorPattern.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    updateDisplay(expression);
}

function appendDigit(value) {
    if (expression === '0' && value === '0') {
        return;
    }

    expression += value;
    updateDisplay(expression);
}

function appendDecimal() {
    if (!expression || operatorPattern.test(expression)) {
        expression += '0.';
        updateDisplay(expression);
        return;
    }

    const parts = expression.split(/[+\-*/%]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
        expression += '.';
        updateDisplay(expression);
    }
}

function appendPercent() {
    if (expression && !operatorPattern.test(expression)) {
        expression += '%';
        updateDisplay(expression);
    }
}

function calculate() {
    if (!expression) {
        return;
    }

    const sanitized = expression.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    try {
        const result = Function(`"use strict"; return (${sanitized})`)();
        if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
            throw new Error('Invalid expression');
        }
        expression = String(result);
        updateDisplay(expression);
    } catch (error) {
        updateDisplay('Error');
        expression = '';
        setTimeout(() => updateDisplay(''), 800);
    }
}

buttons.forEach(button => {
    button.addEventListener('click', (event) => {
        const value = event.target.innerText;

        switch (value) {
            case '=':
                calculate();
                break;
            case 'AC':
                expression = '';
                updateDisplay(expression);
                break;
            case 'DEL':
                expression = expression.slice(0, -1);
                updateDisplay(expression);
                break;
            case '+':
            case '-':
            case '*':
            case '/':
                appendOperator(value);
                break;
            case '%':
                appendPercent();
                break;
            case '.':
                appendDecimal();
                break;
            default:
                appendDigit(value);
                break;
        }
    });
});
