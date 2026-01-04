"use strict";

const displayValue = document.getElementById("display-value");
const btnOperators = document.querySelectorAll("[data-operator]");
const btnNumbers = document.querySelectorAll("[data-number]");
const btnAllClear = document.getElementById("allClear");
const btnDelete = document.getElementById("delete");
const btnDecimal = document.getElementById("decimal");
const btnEquals = document.getElementById("equals");

let canAddDecimal = true;
let canAddOperator = true;
let isFinished = false;

const scrollToRight = ()=>{
  displayValue.scrollLeft = displayValue.scrollWidth;
}

// Key AC => Clear The Display
btnAllClear.addEventListener("click", () => {
  displayValue.textContent = "";
  canAddDecimal = true;
  canAddOperator = false;
});

// Key C => Deleting A Single Character
btnDelete.addEventListener("click", () => {
  displayValue.textContent = displayValue.textContent.slice(0, -1);
  canAddDecimal = !displayValue.textContent.includes(".");
  canAddOperator = !displayValue.textContent.includes(".");
});

// Keys NUMBERS => Typing Number
btnNumbers.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (isFinished) {
      displayValue.textContent = btn.innerText;
      isFinished = false;
    } else {
      displayValue.textContent += btn.innerText;
    }
    canAddOperator = true;
    scrollToRight()
  });
});

// Keys OPERATORS => Typing Oprator
btnOperators.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (displayValue.textContent && canAddOperator) {
      displayValue.textContent += btn.innerText;
      canAddDecimal = true;
      canAddOperator = false;
      scrollToRight()
    }
  });
});

// Key Decimal
btnDecimal.addEventListener("click", () => {
  if (canAddDecimal) {
    displayValue.textContent += ".";
    canAddDecimal = false;
  }
});

// Key EQUALS
btnEquals.addEventListener("click", () => {
  if (displayValue.textContent === "") return;

  try {
    let result = eval(displayValue.textContent);
    displayValue.textContent = String(result);
    canAddDecimal = !displayValue.textContent.includes(".");
    canAddOperator = true;
    isFinished = true;
    displayValue.scrollLeft = 0;
  } catch (error) {
    displayValue.textContent = "ERROR";
    setTimeout(() => (displayValue.textContent = ""), 1500);
  }
});
