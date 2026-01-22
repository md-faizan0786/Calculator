const display = document.getElementById("display");

/* Append value */
function appendValue(value) {
    display.value += value;
}

/* Clear screen */
function clearDisplay() {
    display.value = "";
}

/* Delete last character */
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* Calculate result */
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* Bonus: Keyboard Support */
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key) || key === '.') {
        appendValue(key);
    }

    if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendValue(key);
    }

    if (key === 'Enter') {
        calculate();
    }

    if (key === 'Backspace') {
        deleteLast();
    }

    if (key === 'Escape') {
        clearDisplay();
    }
});
