// Get calculator container
const calculator = document.getElementById("calculator");

// Create display
const display = document.createElement("div");
display.className = "display";
display.innerText = "0";
calculator.appendChild(display);

// Button Layout
const buttons = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".","%","+",
  "C","=",
];

const btnContainer = document.createElement("div");
btnContainer.className = "d-flex flex-wrap justify-content-center";
calculator.appendChild(btnContainer);

// Add buttons dynamically
buttons.forEach(text => {
  let btn = document.createElement("button");
  btn.className = "btn btn-outline-dark";
  btn.innerText = text;
  btn.addEventListener("click", () => handleButton(text));
  btnContainer.appendChild(btn);
});

// Handle button clicks
function handleButton(value) {
  if (value === "C") {
    display.innerText = "0";
  } else if (value === "=") {
    try {
      display.innerText = eval(display.innerText);
    } catch {
      display.innerText = "Error";
    }
  } else {
    if (display.innerText === "0") {
      display.innerText = value;
    } else {
      display.innerText += value;
    }
  }
}

// Keyboard Input Handling
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || ["+","-","*","/","%","."].includes(e.key)) {
    if (display.innerText === "0") {
      display.innerText = e.key;
    } else {
      display.innerText += e.key;
    }
  } else if (e.key === "Enter") {
    try {
      display.innerText = eval(display.innerText);
    } catch {
      display.innerText = "Error";
    }
  } else if (e.key === "Backspace") {
    display.innerText = display.innerText.slice(0, -1) || "0";
  } else {
    alert("Only numbers are allowed");
  }
});
