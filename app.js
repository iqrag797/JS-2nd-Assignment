// Chapter 10 if statement

// Q1)

var usercity = prompt("Enter your city").toUpperCase;

var userenter = prompt("Welcome to city of lights")

// Q2

var userGender = prompt("Enter your gender").toUpperCase;

var message = prompt("Good morning sir").toUpperCase;

// Q3

var message = prompt("Signal lights").toUpperCase;

var message = prompt("Must Stop");

var message = prompt("Ready to move");

var message = prompt("Move now");

// Q4

// Take input remaining fuel in car (in litres) from user
let fuel = parseFloat(prompt("Enter the remaining fuel in your car (in litres):"));

// Check if the current fuel is less than 0.25 litres
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
} else {
    alert("You have ${fuel} litres of fuel remaining.");
}

// Q5

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}
// b.
let b = 82;
if (b++ === 83) {
    console.log("given condition for variable b is true");
}

// c.
let c = 12;
if (c++ === 13) {
    console.log("condition 1 is true");
}
if (c === 13) {
    console.log("condition 2 is true");
}
if (++c < 14) {
    console.log("condition 3 is true");
}
if (c === 14) {
    console.log("condition 4 is true");
}

// d.
let materialCost = 20000;
let laborCost = 2000;
let totalcost = materialcost + laborCost;
if (totalCost === laborCost + materialCost) {
    console.log("The cost equals")
}

// e.

if (true) {
    console.log("True");
}
if (false) {
    console.log("False");
}

// Q6

// Function to calculate grade and remarks based on percentage

function calculateGrade(percentage) {
    if (percentage >= 80) {
        return { grade: "A-one", remarks: "Excellent" };
    } else if (percentage >= 70) {
        return { grade: "A", remarks: "Good" };
    } else if (percentage >= 60) {
        return { grade: "B", remarks: "You need to improve" };
    } else {
        return { grade: "Fail", remarks: "Sorry" };
    }
}

//  Function to compute marks sheet
function computeMarksSheet() {
    // Input marks for three subjects
    let subject1 = parseInt(prompt("Enter marks for Subject 1:"));
    let subject2 = parseInt(prompt("Enter marks for Subject 2:"));
    let subject3 = parseInt(prompt("Enter marks for Subject 3:"));

    // Assuming each subject has a max of 100 marks
    const totalMarks = 300;
    let marksObtained = subject1 + subject2 + subject3;
    let percentage = (marksObtained / totalMarks) * 100;

    // Calculate grade and remarks
    let { grade, remarks } = calculateGrade(percentage);

    // Display marks sheet
    console.log("Marks Sheet");
    console.log("Total marks: ${ totalMarks");
    console.log("Marks obtained: ${ marksObtained");
    console.log("Percentage: ${percentage.toFixed(0)} %");
    console.log("Grade: ${ grade }");
    console.log("Remarks: ${remarks}");
}

// Run the computation
computeMarksSheet();

// Generate a secret number between 1 and 10
let secretNumber = Math.floor(Math.random() * 10) + 1;

// Prompt user to guess the secret number
let guess = parseInt(prompt("Guess the secret number (1-10):"));

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {
    alert("Close enough to the correct answer");
} else {
    alert("Try again! The secret number was " + secretNumber);
}

// chapter 12, 13

// Q1

function checkCharacter(char) {
    // Get the ASCII value of the character
    let asciiValue = char.charCodeAt(0);

    // Check if the input is a number
    if (asciiValue >= 48 && asciiValue <= 57) {
        console.log("The input is a number.");
    }
    // Check if the input is an uppercase letter
    else if (asciiValue >= 65 && asciiValue <= 90) {
        console.log("The input is an uppercase letter.");
    }
    // Check if the input is a lowercase letter
    else if (asciiValue >= 97 && asciiValue <= 122) {
        console.log("The input is a lowercase letter.");
    } else {
        console.log("The input is neither a number nor a letter.");
    }
}

// Example usage
let char = 'A'; // you can change this to test different inputs
checkCharacter(char);

// Q2

// Function to compare two integers
function compareIntegers(a, b) {
    // Check if the integers are equal
    if (a === b) {
        console.log("Both integers are equal: ${a} = ${b}");
    } else {
        // Display the larger integer
        let larger = (a > b) ? a : b;
        console.log("The larger integer is: ${larger}");
        console.log("The integers are not equal: ${a} ≠ ${b}");
    }
}

// Example usage
let num1 = parseInt(prompt("Enter the first integer:"));
let num2 = parseInt(prompt("Enter the second integer:"));
compareIntegers(num1, num2);

// Q3

// Take input from user
let num = parseFloat(prompt("Enter a number:"));

// Check if the number is positive, negative, or zero
if (num > 0) {
    alert("The number is positive.");
} else if (num < 0) {
    alert("The number is negative.");
} else {
    alert("The number is zero.");
}

// Q4

function isVowel(char) {
    const vowels = 'aeiouAEIOU';
    return vowels.includes(char);
}

// Example usage:
console.log(isVowel('a')); // true
console.log(isVowel('b')); // false
console.log(isVowel('A')); // true

// Q6

var greeting;
var hour = 13;
if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 18) {
    greeting = "Good afternoon";
} else {
    greeting = "Good evening";
}
console.log(greeting); // Outputs: "Good afternoon"








