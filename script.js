// Verify JavaScript is connected
console.log("Calculator loaded!");

// Calculator state
let firstNumber = "";
let currentOperator = "";
let waitingForSecondNumber=false;
let secondNumber="";

// Basic calculator operations
const add=(a,b)=>a+b; // Add arrow function
const subtract=(a,b)=>a-b; // Subtract arrow function
const multiply=(a,b)=>a*b; // Multiply arrow function
const divide=(a,b)=>{ // Divide arrow function
    if (b === 0) {
    return "Error";
    }

return a / b;
}; 

//Function to check the operator is "+", "-", "×", or "÷" then call the correct function?"
const operate=(operator,num1,num2)=>{
    if(operator === "+"){
        return add(num1,num2);
    }else if(operator === "-"){
        return subtract(num1,num2);
    }else if(operator === "*"){
        return multiply(num1,num2);
    }else if (operator === "/") {
        return divide(num1, num2);
    }else {
        return "Invalid operator";
    }
}

// Calculator display element
const display=document.querySelector(".display");
display.textContent="0";

// All number buttons
const digitButtons=document.querySelectorAll(".digit");
// Display clicked digit on calculator screen
digitButtons.forEach(
    (button)=>{
        button.addEventListener(
            "click",()=>{

                if (waitingForSecondNumber) {
                    display.textContent=button.textContent;
                    waitingForSecondNumber=false;
                    return;
                }
                // Replace initial zero with first entered digit
                if (display.textContent==="0") {
                    display.textContent=button.textContent;
                }else{
                display.textContent=display.textContent+button.textContent;
                }
            }
        );
    }
);

// Reset calculator state and display
const clearButton=document.querySelector(".clear");
clearButton.addEventListener("click", () => {
    display.textContent = "0";
    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
    waitingForSecondNumber = false;
   }
);

// Operator Buttons
const operatorButtons=document.querySelectorAll(".operator");
operatorButtons.forEach(
    (button)=>{
        button.addEventListener(
            "click",()=>{
                if (button.textContent==="+") {
                    firstNumber=display.textContent;
                    currentOperator="+";
                    waitingForSecondNumber=true;
                    display.textContent=currentOperator;
                }else if(button.textContent==="-"){
                    firstNumber=display.textContent;
                    currentOperator="-";
                    waitingForSecondNumber=true;
                    display.textContent=currentOperator;
                }else if(button.textContent==="x"){
                    firstNumber=display.textContent;
                    currentOperator="*";
                    waitingForSecondNumber=true;
                    display.textContent="x";
                }else if(button.textContent==="÷"){
                    firstNumber=display.textContent;
                    currentOperator="/";
                    waitingForSecondNumber=true;
                    display.textContent="÷";
                }
            }
        )
    }
);

//Equal Button
const equalButton = document.querySelector(".equal");
equalButton.addEventListener(
    "click",()=>{
        secondNumber=display.textContent;
        const result=operate(currentOperator,Number(firstNumber),Number(secondNumber));
        display.textContent=result;
    }
);
