
const display = document.getElementById('display');


let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;


function updateDisplay() {
    display.value = currentInput;
}


function inputNumber(number) {
    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0') {
            currentInput = number;
        } else {
            currentInput += number;
        }
    }
    updateDisplay();
}

function inputDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }
    
    if (!currentInput.includes('.')) {
        currentInput += '.';
        updateDisplay();
    }
}


function clearAll() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}


function setOperation(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousInput = currentInput;
    operation = op;
    shouldResetDisplay = true;
}


function calculate() {
    if (operation === null || shouldResetDisplay) return;
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    let result = 0;
    
    switch(operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clearAll();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
   
    currentInput = Math.round(result * 1000000) / 1000000;
    currentInput = currentInput.toString();
    operation = null;
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay();
}


function handleKeyboard(e) {
    const key = e.key;
    
    if (key >= '0' && key <= '9') {
        inputNumber(key);
    } else if (key === '.') {
        inputDecimal();
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        setOperation(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === 'Backspace') {
       
        if (!shouldResetDisplay && currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
            if (currentInput === '') currentInput = '0';
            updateDisplay();
        } else if (!shouldResetDisplay && currentInput.length === 1) {
            currentInput = '0';
            updateDisplay();
        }
    }
}


document.querySelectorAll('.digits button').forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;
        
        if (buttonText >= '0' && buttonText <= '9') {
            inputNumber(buttonText);
        } 
        else if (buttonText === '.') {
            inputDecimal();
        }
        else if (buttonText === 'clear') {
            clearAll();
        }
        else if (buttonText === '=') {
            calculate();
        }
        else if (buttonText === '+' || buttonText === '-' || buttonText === '*' || buttonText === '/') {
            setOperation(buttonText);
        }
    });
});


window.addEventListener('keydown', handleKeyboard);


updateDisplay();