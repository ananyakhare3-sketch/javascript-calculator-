function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let display = document.getElementById("display");

    try {
        if (display.value.includes("/0")) {
            display.value = "Cannot divide by zero";
            return;
        }

        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}