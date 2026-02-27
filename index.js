const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // The eval function evaluates the string as a mathematical expression
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        // Clears the error after 1.5 seconds
        setTimeout(clearDisplay, 1500);
    }
}