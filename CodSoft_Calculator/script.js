let display = document.getElementById("display");

// Add values to display
function appendValue(value) {

    if (value === "*") {
        display.value += "×";
    } 
    else if (value === "/") {
        display.value += "÷";
    } 
    else {
        display.value += value;
    }
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {

        let expression = display.value
            .replace(/×/g, "*")
            .replace(/÷/g, "/");

        display.value = eval(expression);

    } catch {
        display.value = "Error";
    }
}