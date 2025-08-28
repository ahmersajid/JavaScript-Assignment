let num = prompt("Enter a number of whether");

if (num === '3') {
    document.write("whether is so cool to day");
}

else {
    document.write("Number is not divisible by 3");
}
document.writeln('</br>');
let age = +prompt("What is your age?");

if (age <= 18) {
    document.write("Too young");
}

else if (age >= 18) {
    document.write("old enough");
}

document.writeln('</br>');


let pas = 125;
let userpas = +prompt("Pleas enter your password");


if (pas === userpas) {
    document.write("Correct! The passwordyou enterd matches the original password");
}

else if (userpas)  {
    document.write("Incorrect password");
}
 
else {
document.write("Pleas enter your password");
}

let firstName = "Osaid";

if (firstName === "Ahmer") {
    document.write("Hello Ahmer!");
}

let hour = 13;
if (hour < 18) {
    greeting = "Good day";
}    
else {
    greeting = "Good evening";
}

let int1 = +prompt("Enter first integer");
let int2 = +prompt("Enter seconed integer");

if (int1 > int2) {
    document.write(int1 , int2);
}

else if (int1 === int2) {
    document.write(int1,int2);
}

let month = 8;

if (month === 1) {
    alert("January");
}

else if (month === 2) {
    alert("February");
}

else if (month === 3) {
    alert("Marach");
}

else if (month === 4) {
    alert("May");
}

else if (month === 5) {
    alert("April");
}

else if (month === 6) {
    alert("June");
}

else if (month === 7) {
    alert("July");
}

else if (month === 8) {
    alert("August");
}

else if (month === 9) {
    alert("September");
}

else if (month === 10) {
    alert("October");
}

else if (month === 11) {
    alert("November");
}

else if (month === 12) {
    alert("December");
}

else {
    alert("Invalid mounth");
}

