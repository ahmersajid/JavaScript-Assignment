let firName = prompt("Plese enter your first name");
let lasName = prompt("Pleas enter your last name");

let greet = `<h2>Full Name</h2> ${firName} ${lasName}` 

document.write(greet);

function displayLength() {
    // Get the user input
    let userInput = document.getElementById('phoneModel').value;

    // Calculate the length of the inpu
    let length = userInput.length;

    // Display the result
    document.getElementById('result').innerHTML = "My favorite phone is: " + userInput + "<br>Length of string: " + length; 
}

// Define the string
let word = 'Pakistan';

// Find the index of 'n'
let index = word.indexOf('n');

// Display the result in the browse
document.getElementById("result1").innerHTML = `String: ${word} <br> Index of 'n': ${index}`

// Define the string
let str = "Hello World";

// Find the last index of 'I'
let lastIndex = str.lastIndexOf('I');

// Display the result in the browser
document.getElementById('result2').innerHTML = `String: ${str} <br> Last index of 'I': ${lastIndex}`

// Define the string
let word1 = 'Pakistani'

// Find the first index of 'I'
let centIndex = word1.indexOf('i');

// Display the result in the browser
document.getElementById('result3').innerHTML = `String: ${word1} <br> Character at index ${centIndex}:i`


let firName1 = prompt("Plese enter your first name");
let lasName2 = prompt("Pleas enter your last name");

let concat = firName1.concat(lasName2);

document.getElementById('result4').innerHTML = `${concat}`

let city = "Hyderabad.";
document.writeln(`City: ${city}<br>`);
let find = 'Hydera';
let reqIndx = city.indexOf(find);

if (reqIndx !== -1) {
    city = city.slice(0,reqIndx) + "Islam" + city.slice(reqIndx + find.length);
}

document.writeln(`After replacement: ${city}<br><br>`);

let message = "Ahmer and Osaid are best friends.They play cricket and football together.";
document.writeln(`Message: ${message}<br>`)
let UpdMes = message.replace(/and/g,"&");

document.writeln(`After replacement: ${UpdMes}<br><br>`);

let string = "804";
num = Number(string);

document.writeln("Value: " + string + "<br>Type: " + typeof string + "<br>");
document.writeln("Value: "  + num + "<br>Type: " + typeof num + "<br>");

function extractDomain() {

// Get the URL from the input filed
let url = document.getElementById('urlInput').value;

// Extract the domin name
let domain = url.replace('www.','');

// Display the domain name
document.getElementById('result6').innerHTML = `URL: ${url} <br> Domain: ${domain}`;

}

function UpperCase() {

    // Get the input by the user
    let userInput = document.querySelectorAll('.userInput').value; 

    // Change into Upper case
    userInput = userInput.toUpperCase()
 
    // display the Upper case value
    document.querySelectorAll('.result7').innerHTML = `Upper case: ${userInput}`;  
   
}
 

let userInput1 = prompt("Enter a word:");

let upperCaseInput = userInput1.toUpperCase();

document.writeln("User input: " + userInput1);
document.writeln("<br>");
document.writeln("Upper case: " + upperCaseInput);
document.writeln("<br><br>");

let userInput2 = prompt("Enter a word:");
userInput2 = userInput2.toUpperCase();

let lowerCaseInput = userInput2.toLowerCase();

document.writeln("User input: " + userInput2);
document.writeln("<br>");
document.writeln("Lower case: " + lowerCaseInput);
document.writeln("<br><br>");

function FirstLetterCapital() {

let input = document.querySelectorAll('.userInput2')[0].value;
input.value = '';
let frstChr = input[0];
frstChr = frstChr.toUpperCase(); 

let restChr = input.slice(1);
restChr = restChr.toLowerCase();

let result = `${frstChr}${restChr}`
document.querySelectorAll('.result11')[0].innerHTML = `${result}`;

}


let num = prompt("Enter a number");
let str1 = num.toString();
let result = str.replace('.','');

document.writeln("Number: " + num);
document.writeln('<br>');
document.writeln("Result: " + result);
document.writeln('<br><br>');

let a = "3";
let b = "3";
let x = a + b;

document.writeln(x + "<br>");
document.writeln("a is " + a + "<br>");
document.writeln("b is " + b + "<br>");
document.writeln("a + b is " + x + "<br><br>");

let c = '3';
let d = '3';
let y = c - d;

document.writeln(`c is ${c} <br>`);
document.writeln(`d is ${d} <br>`);
document.writeln(`c - d is ${y} <br><br>`);

function isValidUsername(username) {
    let sepecialSymbols = ['@','.','!'];

    for (let symbol of sepecialSymbols) {
       if (username.includes(symbol)) {
           return false;
       }
    }
    return true;
}

function promptForUsername(){
    let username = prompt("Pleas enter yuor username");

    while (!isValidUsername(username)){
        alert("Pleas enter a valid username.Special symbols [@,.,!]are not allowed.")
        username = prompt("Pleas enternyour username:");
    }
    alert("Username is valid: " + username);
}
promptForUsername();

function searchIftar() {
    let iftar = ['pokora','roll','fruit chaat','samose','rooh afza'];

    let userInput = prompt("Welcome to Ramadan shope.What do you want to order?");
 
    let searchIftar = userInput.toLowerCase();

    let index = iftar.findIndex(item => item.toLowerCase() === searchIftar);

    if (index !== -1) {
       document.writeln(`${index} is available at index ${index} in our shope.`)
    }
    else{ 
        document.writeln(`We are sorry. ${userInput} is not available in our shope`);
    }
}

searchIftar();

function compareStrings(str2,str3){
    if (str2 > str3) {
       document.writeln(`${str2} is greater than ${str3}`);
    }
    else if (str2 < str3) {
     document.writeln(`${str3} is greater than ${str2}`);
    }
    else {
        document.writeln(`${str2} and ${str3} are equle`);
    }
}

let string2 = "car";
let string3 = "cab";
compareStrings(string2,string3);

function validatePassword() {
    let Password = document.getElementById('passwordInput').value;

    let resultElemant = document.getElementById('result8');

    // check if password is at least 6 characters long
    if (Password.length < 6) {
        resultElemant.textContent = "Password must be at least 6 characters longe.";
        resultElemant.style.color = 'red';
        return;
  }

//  Chack if password start with a number
     if (/^\d/.test(Password)) {
        resultElemant.testContent = "Password connot begin with a number.";
        return;     
     }

//  chack if password contains both alphabets and number
    if (!/[a-zA-Z]/.test(Password) || !/\d/.test(Password)) {
       resultElemant.textContent = "Password must contain both alphabets and number.";
       resultElemant.style.color = 'red';
       return;
    }

    // If all check pass
    resultElemant.textContent ="Password is valid.";
    resultElemant.style.color  = 'green';
}

let universityArr = "Iqura University of Karachi";
universityArr = universityArr.split('');
universityArr.forEach(function(Character){
  document.writeln (Character + '<br>');
 }
)


function displaylastCharacter() {
    let userInput = document.querySelectorAll('.userInput1')[0].value;

    let lastCharacter = userInput.charAt(userInput.length -1);  

    document.querySelectorAll('.result9')[0].innerHTML = ` User input: ${userInput}  <br> last character of input: ${lastCharacter}`
}

let text = document.querySelectorAll('.text')[0].textContent;

let lowerText = text.toLowerCase();

let words = lowerText.split(' ');

let count = 0;

words.forEach(function(word){
  if (words === "the") {
    count++;
  }
 }
);

document.querySelectorAll('.result10')[0].innerHTML = `There are ${count} occurrence(s) of word 'the'`;

let str3 = document.querySelectorAll('.String')[0].textContent;

let lowerStr = str3.toLowerCase();

let vowelCount = 0;
let consonantCount = 0;

let vowels = ['a','e','i','o','u'];

for (let i = 0; i < lowerStr.length; i++) {
  let char = lowerStr[i];
  if (vowels.includes(char)) {
    vowelCount++
  }
  else if (char >= 'a' && char <= 'z') {
    consonantCount++;
  }
}

document.querySelectorAll('.vowelResult')[0].textContent =` Number of vowels: ${vowelCount}`;
document.querySelectorAll('.consonantResult')[0].textContent = `Number of consonant: ${consonantCount}`;