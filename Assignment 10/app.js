 function positiveinteger() {
    let userInput1 = document.querySelectorAll('.userInput1')[0].value;
    
    document.querySelectorAll('.result1')[0].innerHTML = `number:  ${userInput1}  <br>  round off value:  ${Math.round (userInput1)} 
    <br>  floor value:  ${Math.floor (userInput1)}  <br>  ceil value:  ${Math.ceil (userInput1)}`;
}

function negativeinteger() {
    let userInput2 = document.querySelectorAll('.userInput2')[0].value;

    document.querySelectorAll('.result2')[0].innerHTML = `number: ${userInput2} <br> round off value: ${Math.random(userInput2)} 
    <br> floor value: ${Math.floor(userInput2)} <br> ceil value: ${Math.ceil(userInput2)}`;
}

function positivefloatingpoint() {
    let userInput3 = document.querySelectorAll('.userInput3')[0].value;

    document.querySelectorAll('.result3')[0].innerHTML = `number: ${userInput3} <br> round off value: ${Math.random(userInput3)} 
    <br> floor value: ${Math.floor(userInput3)} <br> ceil value: ${Math.ceil(userInput3)}`;
}

function negativeFloatingpoint() {
    let userInput4 = document.querySelectorAll('.userInput4')[0].value;

    document.querySelectorAll('.result4')[0].innerHTML = `number: ${userInput4} <br> round off value: ${Math.random(userInput4)}
    <br> floor value: ${Math.floor(userInput4)} <br> ceil value: ${Math.ceil(userInput4)}`; 
}

function displayAbsolutevalue() {
    let userInput5 = document.querySelectorAll('.userInput5')[0].value;
    
    let Absolutevalue = Math.abs(userInput5)

    document.querySelectorAll('.result5')[0].innerHTML = `The absolute value of is: ${Absolutevalue}`
}

function randomNum() {
 let randomNum = Math.floor(Math.random() * 6) + 1;

 document.querySelectorAll('.result6')[0].innerHTML = `random dice value: ${randomNum}`
}

function randomCoin() {
  let randomValue =Math.random();
  let result = randomValue < 0.5 ? "Heads" : "Tails";

  document.querySelectorAll('.result7')[0].innerHTML = `random coin value:${result}`
}

function randomNum2() {
    let randomNum = Math.floor(Math.random() * 100) + 1;
 
    document.querySelectorAll('.result8')[0].innerHTML = `random number between 1 and 100: ${randomNum}`
 }

function UserWeight() {
    let UserWeight = document.querySelectorAll('.userInput6')[0].value;

    document.querySelectorAll('.result9')[0].innerHTML = `The weight of user is ${UserWeight} Kilograms`;
}

function GuessNumber() {
  let userNumber = document.querySelectorAll('.userInput7')[0].value;

  let randomNum = Math.floor(Math.random() * 10) + 1;

  if  (userNumber === randomNum) {
     document.querySelectorAll('.result10')[0].innerHTML = `Congratulation! You have guessed the correct number`;
  }
  else {
    document.querySelectorAll('.result10')[0].innerHTML = `Try again!`;
  }  
}

let nowDate = new Date();
document.querySelectorAll('.result11')[0].innerHTML = `Current Date is: ${nowDate}`;

let month = ["January","February","March","April","May","June","July","August","September","October","November","December"];

let nowMonth = month[new Date().getMonth()];
document.querySelectorAll('.result12')[0].innerHTML = `Current month: ${nowMonth}`;

let dayNum = new Date().getDay();
let days = ['Sunday','Monday','Thusday','Wednesday','Thursday','Friday','Saturday'];
let FullDayName = days[dayNum];
let shortDayName = FullDayName.slice(0,3);
alert(shortDayName);

let CurrentDay = new Date().getDay();
let CurrentDayName = days['Friday','Saturday'];
let ChangeText = CurrentDayName;
ChangeText = "It`s Fun day";
document.querySelectorAll('.result13')[0].innerHTML = `${ChangeText}`;

let today = new Date();
let dayOfMonth = today.getDate();

 if (dayOfMonth < 16) {
    document.querySelectorAll('.result14')[0].innerHTML = `First fifteen days of the month`;
 }

 else {
    document.querySelectorAll('.result14')[0].innerHTML = `Last days of the month`;
 }

 let toDate = new Date();
 let nowmonth = month[new Date().getMonth()];
 let nowDate1 = new Date().getDate();
 let nowYear = new Date().getFullYear();
document.querySelectorAll('.result15')[0].innerHTML = `Current Date: ${toDate}`;
document.querySelectorAll('.result16')[0].innerHTML = `Elapsed milliseconds since ${nowmonth} ${nowDate1} , ${nowYear} ${toDate/1000}`;
document.querySelectorAll('.result17')[0].innerHTML = `Elapsed minutes since ${nowmonth} ${nowDate1} , ${nowYear} ${toDate/1000/60/60}`;
 
let now = new Date();

let CurrentHours = now.getHours();

if (CurrentHours < 12) {
  alert("It's AM");
}
else {
    alert("It's PM");
}

let laterDate = new Date(2021,12,30);
document.querySelectorAll('.result18')[0].innerHTML = `Later date: ${laterDate}`;

let day = new Date();
let RamadanStart = new Date("March 2, 2025");

let TimeDiff = day - RamadanStart;
let passedTime =  Math.floor(TimeDiff/(1000*60*60*24));

alert (`${passedTime}`)
document.querySelectorAll('.result19')[0].innerHTML = `${passedTime} day have passed since 1st Ramandan,2025`;


let CurrentDate = new Date();

document.querySelectorAll('.result20')[0].innerHTML = `Current date:${CurrentDate}`;

CurrentDate.setHours(CurrentDate.getHours() + 1);

document.querySelectorAll('.result21')[0].innerHTML = `1 hour later, it will be: ${CurrentDate}`;

let newdate = new Date();

document.querySelectorAll('.result22')[0].innerHTML = `current date: ${newdate}`;

newdate.setFullYear(newdate.getFullYear() - 100);

document.querySelectorAll('.result23')[0].innerHTML = `100 years back, it was ${newdate}`;

function AgeCalculate() {
  let [userInput8,result24] = document.querySelectorAll('.userInput8,.result24');
  
  let currentYear = new Date().getFullYear()
  let birthYear = currentYear -  userInput8.value;
  result24.innerHTML = `Your age is ${userInput8.value} <br> Your birth year is ${birthYear}`;
  userInput8.value = '';
}

