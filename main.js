
// Q1: Personalized Greeting
/*
let userName = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));

let currentYear = 2026;
let birthYear = currentYear - age;

console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);
*/



// Q2: Currency Converter
/*
let egp = Number(prompt("Enter amount in EGP:"));

let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

// toFixed(2) keeps only 2 numbers after the decimal point
console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");
*/


// Q3: Even or Odd Checker
/*
let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
    console.log(number + " is an even number");
} else {
    console.log(number + " is an odd number");
}
*/


// Q4: Time of Day Greeting
/*
let hour = 14; // change this value (0 - 23) to test

if (hour < 12) {
    console.log("Good morning!");
} else if (hour < 18) {
    console.log("Good afternoon!");
} else {
    console.log("Good evening!");
}
*/


// Q5: Average Score Calculator
/*
let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));

let average = (score1 + score2 + score3) / 3;

let passStatus = "Fail";
if (average >= 50) {
    passStatus = "Pass";
}

console.log("Average: " + average.toFixed(2) + ", Status: " + passStatus);
*/


// Q6: Simple Calculator
/*
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

// the ( ) around the math are important,
// without them + will join the numbers as text
switch (operator) {
    case "+":
        console.log(num1 + " + " + num2 + " = " + (num1 + num2));
        break;
    case "-":
        console.log(num1 + " - " + num2 + " = " + (num1 - num2));
        break;
    case "*":
        console.log(num1 + " * " + num2 + " = " + (num1 * num2));
        break;
    case "/":
        console.log(num1 + " / " + num2 + " = " + (num1 / num2));
        break;
    default:
        console.log("Invalid operator");
}
*/


// Q7: Multiplication Table
/*
let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
*/


// Q8: Even Numbers Printer
/*
let evens = "";

for (let i = 2; i <= 10; i += 2) {
    evens += i;
}

console.log(evens);
*/


// Q9: Factorial Calculator
/*
let factorial = 1;

for (let i = 5; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial);
*/


// Q10: Smallest Integer Finder
/*
let n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);
*/


// Q11: Value Swapper (without a third variable)
/*
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2; // num1 now holds the total
num2 = num1 - num2; // total - old num2 = old num1
num1 = num1 - num2; // total - old num1 = old num2

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/


// Q12: Movie Access Checker
/*
let age = Number(prompt("Enter your age:"));

// Boolean("no") gives true (any text that is not empty is true),
// so we compare with "yes" to get a real true / false
let hasTicket = prompt("Do you have a ticket? (yes / no)") === "yes";

let canEnter = age >= 18 || hasTicket;

console.log("Access granted: " + canEnter);
*/


// Q13: Largest Number Finder
/*
let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest;

if (a >= b) {
    if (a >= c) {
        largest = a;
    } else {
        largest = c;
    }
} else {
    if (b >= c) {
        largest = b;
    } else {
        largest = c;
    }
}

console.log("Largest number is: " + largest);
*/


// Q14: Salary Calculator
/*
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));

let regularPay;
let overtimePay;

if (hours > 40) {
    regularPay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
} else {
    regularPay = hours * rate;
    overtimePay = 0;
}

let total = regularPay + overtimePay;

console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + total);
*/


// Q15: BMI Calculator
/*
let weight = Number(prompt("Enter your weight (kg):"));
let height = Number(prompt("Enter your height (m):"));

let bmi = weight / (height * height);

let category;
if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/


// Q16: Shopping Cart Total
/*
let amount = Number(prompt("Enter purchase amount:"));

let tax = amount * 10 / 100;

let discount = 0;
if (amount > 100) {
    discount = amount * 5 / 100;
}

let finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/


// Q17: ATM Simulator
/*
let currentBalance = 500;

// switch uses === so we convert the choice to a number first
let operation = Number(prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit"));
let amount;

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;
    case 2:
        amount = Number(prompt("Enter amount to withdraw:"));
        if (amount > currentBalance) {
            console.log("Not enough balance. Your balance is: $" + currentBalance);
        } else {
            currentBalance -= amount;
            console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
        }
        break;
    case 3:
        amount = Number(prompt("Enter amount to deposit:"));
        currentBalance += amount;
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
        break;
    default:
        console.log("Invalid operation");
}
*/


// Q18: FizzBuzz
/*
let output = "";

for (let i = 1; i <= 100; i++) {
    // check 3 AND 5 first, otherwise 15 would stop at "Fizz"
    if (i % 3 === 0 && i % 5 === 0) {
        output += "FizzBuzz ";
    } else if (i % 3 === 0) {
        output += "Fizz ";
    } else if (i % 5 === 0) {
        output += "Buzz ";
    } else {
        output += i + " ";
    }
}

console.log(output);
*/


// Q19: Star Pattern Printer
/*
let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}
*/


// Q20: Sum of Digits
/*
// we keep the input as text so we can go over it digit by digit
let num = prompt("Enter a number:");
let sum = 0;

for (let i = 0; i < num.length; i++) {
    sum += Number(num[i]);
}

console.log("Sum of digits: " + sum);
*/
