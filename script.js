// 1. Objek untuk menyimpan status kalkulator
const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

// 2. Fungsi untuk memperbarui layar
function updateDisplay() {
    const screen = document.querySelector('#screen');
    screen.value = calculator.displayValue;
}
updateDisplay();

// 3. Fungsi untuk menyalakan tombol operator yang aktif
function highlightOperator(op) {
    const activeButton = document.querySelector(`button[value="${op}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// 4. Fungsi untuk mematikan semua efek aktif operator
function clearActiveOperators() {
    const operatorButtons = document.querySelectorAll('.operator');
    operatorButtons.forEach(button => {
        button.classList.remove('active');
    });
}

// 5. Fungsi saat tombol angka ditekan
function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;
    if (waitingForSecondOperand === true) {
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

// 6. Fungsi saat tombol desimal ditekan
function inputDecimal(dot) {
    if (calculator.waitingForSecondOperand === true) {
        calculator.displayValue = "0."
        calculator.waitingForSecondOperand = false;
        return
    }
    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

// 7. Fungsi saat tombol operator ditekan
function handleOperator(nextOperator) {
    const { firstOperand, displayValue, operator } = calculator;
    const inputValue = parseFloat(displayValue);

    if (operator && calculator.waitingForSecondOperand)  {
        calculator.operator = nextOperator;
        return;
    }

    if (firstOperand === null && !isNaN(inputValue)) {
        calculator.firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        calculator.displayValue = `${parseFloat(result.toFixed(7))}`;
        calculator.firstOperand = result;
    }

    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
}

// 8. Fungsi Logika Matematika
function calculate(firstOperand, secondOperand, operator) {
    if (operator === '+') return firstOperand + secondOperand;
    if (operator === '-') return firstOperand - secondOperand;
    if (operator === '*') return firstOperand * secondOperand;
    if (operator === '/') return firstOperand / secondOperand;
    return secondOperand;
}

// 9. Fungsi Reset
function resetCalculator() {
    calculator.displayValue = '0';
    calculator.firstOperand = null;
    calculator.waitingForSecondOperand = false;
    calculator.operator = null;
}

// 10. Event Listener
const keys = document.querySelector('.calculator-keys');
keys.addEventListener('click', (event) => {
    const { target } = event;
    if (!target.matches('button')) return;

    if (target.classList.contains('operator')) {
        clearActiveOperators();
        handleOperator(target.value);
        highlightOperator(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('decimal')) {
        clearActiveOperators();
        inputDecimal(target.value);
        updateDisplay();
        return;
    }

    if (target.classList.contains('all-clear')) {
        clearActiveOperators();
        resetCalculator();
        updateDisplay();
        return;
    }

    if (target.classList.contains('equal-sign')) {
        clearActiveOperators();
        handleOperator(target.value);
        updateDisplay();
        return;
    }

    clearActiveOperators();
    inputDigit(target.value);
    updateDisplay();
});