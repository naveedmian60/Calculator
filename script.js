const display = document.getElementById("display");

function press(value) {
    const operators = ["+", "-", "*", "/"];
    const lastChar = display.value.slice(-1);

    if (operators.includes(value)) {
        if (display.value === "" && value !== "-") return;
        if (operators.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + value;
            return;
        }
    }
    display.value += value;
    display.scrollLeft = display.scrollWidth;
}


function backspace() {
    if (display.value === "Error") {
        display.value = "";
    } else {
        display.value = display.value.slice(0, -1);
    }
}



function clearDisplay() {
    display.value = "";
}
function calculate() {
    try {
        if (display.value === "" || display.value === "Error")  return;
        let result = eval(display.value);
        if (result === Infinity || result === -Infinity || isNaN(result)) {
          display.value = "Error";  
        } else {
            if (Number.isInteger(result)) {
                display.value = result;
            } else {
              display.value = parseFloat(result.toFixed(8));
            }
        }
    }catch(e){
        display.value = "Error";
    }
}