console.log("hello bong jovi");

// use let keyword to declare, initialize, assign value to variable
var name = "bong jovi";
name = "bong jovi 2";
console.log("My name is: " + name);
var age = 30;
console.log("My age is: " + age);

let city = "New York";
console.log("My city is: " + city);
let cctv = "Los Angeles"; 
console.log("My new city is: " + city);

// let dollar = prompt("Enter your dollar to riel: ");
// let riel = dollar *  4100;
// console.log("Your riel is: " + riel);

// declare variable using the case sensitive of naming variable
var amount;
amount = prompt("Enter the amount of money: ");
console.log("The amount of money : ", amount);

var amountOfMoney = parseInt(amount);
console.log("The amount of money: ", amountOfMoney);

// convert riel to dollar
let totalAmountConvertFromRielToDollar = amountOfMoney / 4100;
console.log(`The total amount of convertion from riel to dollar: $${totalAmountConvertFromRielToDollar}`);
// convert dollar to riel
let totalAmountConvertFromDollarToRiel = amountOfMoney * 4100;
console.log(`The total amount of convertion from dollar to riel: ៛${totalAmountConvertFromDollarToRiel}`);

console.dir(window.location);