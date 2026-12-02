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

                // Start a new calculation after an error
                if (display.textContent === "Error") {
                   display.textContent = button.textContent;

                   // Reset calculator state after an error
                   firstNumber = "";
                   secondNumber = "";
                   currentOperator = "";
                   waitingForSecondNumber = false;
                   return;
                }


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

                // Check for a pending calculation
                if (currentOperator !== "" && !waitingForSecondNumber) {
                   const result = operate(
                   currentOperator,Number(firstNumber),Number(display.textContent));
                   
                 display.textContent = result;

                 // Store intermediate result for chained calculations
                 firstNumber = result;
                }
                

                firstNumber=display.textContent;
                currentOperator=button.textContent;
                waitingForSecondNumber=true;
            }
        )
    }
);

//Equal Button
const equalButton = document.querySelector(".equal");
equalButton.addEventListener(
    "click",()=>{
        // Prevent calculation if second number has not been entered
        if (waitingForSecondNumber) {
             return;
        }

        secondNumber=display.textContent;
        const result=operate(currentOperator,Number(firstNumber),Number(secondNumber));
        display.textContent=result;
        
        // Store result for the next calculation
        firstNumber = result;

        // Clear operator after completing calculation
        currentOperator = "";
    }
);

// Decimal button
const decimalButton = document.querySelector(".decimal");
decimalButton.addEventListener("click", () => {

    // Prevent multiple decimal points in the same number 
    if (display.textContent.includes(".")) {
        return;
    }

    // Append decimal point to the current number
    display.textContent=display.textContent+".";
});

//Back-Space-Button
const backSpaceButton=document.querySelector(".backspace");
backSpaceButton.addEventListener(
    "click",()=>{
        display.textContent=display.textContent.slice(0,-1);
        
        // If the display is empty after backspace, reset it to "0"
        if(display.textContent===""){
            display.textContent="0";
        }
    }

);

