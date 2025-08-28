let num1 = +prompt ('enter a number for addiction');
let num2 = +prompt ('enter another number for addiction');
console.log(num1 + num2);

let num3 = +prompt ('enter a number for subtraction');
let num4 = +prompt ('enter another number for subtraction');
console.log(num3 - num4);

let num5 = +prompt ('enter a number for multiplication');
let num6 = +prompt ('enter another number for multiplication');
console.log(num5 * num6);

let num7 = +prompt ('enter a number for division');
let num8 = +prompt ('enter another number for division');
console.log(num7 / num8);

let num9 = +prompt ('enter a number for modulus');
let num10 = +prompt ('enter another number for modulus');
console.log(num9 % num10);

let num11 = 0;
console.log(num11);


let num12 = 3;
console.log (num12);

let num13 = 2+2;
console.log (num13);

let num14 = confirm(7);
console.log (7 + 4);

let num15 = confirm(9);
console.log(9 + 1);

let num16 = confirm(3 / 3);
console.log(3 / 3);

let PRticket = confirm('Price of one movie ticket is 600');
let tickcon = prompt('how many ticket you want');
let UserValue2 = console.log(tickcon * 600)


let table = +prompt('enter a table number');
let count = 1;
console.log (
   table + "x" + count + "=" + table * count++ 
)
console.log (
    table + "x" + count + "=" + table * count++ 
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
console.log (
    table + "x" + count + "=" + table * count++
)
 let temperature = confirm ('You want to convert celsius into fahrenheit?');
 let UserValue = +prompt('Degree celsius')
 let equation =  (UserValue-32)* 5/9 ;
 console.log(equation); 

 let temperat = confirm ('You want to convert fahrenheit into celsius?');
 let UserValue1 = +prompt('fahrenheit')
 let equation1 =  (UserValue1-32)* 5/9 ;
 console.log(equation1); 


let prd1 = prompt("product name");
let prd2 = prompt("another product name");
let price1 = prompt("enter a price of first product");
let price2 = prompt("enter a price of second product");
let Qty1 = prompt("enter a quantity of first product");
let Qty2 = prompt("enter a quantity of second product");
let Shipping = +prompt("enter shipment charges");


document.write("<h1> Shopping Cart </h1>");
document.write("<p>price of " + prd1 + " is " + price1 + ".</p>");
document.write("<p>Quantity of " + prd1 + " is " + Qty1 + ".</p>");

document.write("<p>price of " + prd2 + " is " + price2 + ".</p>");
document.write("<p>Quantity of " + prd2 + " is " + price2 + ".</p>" );

document.write("Shipping charges: " + Shipping + ".</p>");
let totalcost = (price1 * Qty1) + (price2 * Qty2) + (Shipping);
document.write("<p>Total Price: " + totalcost + ".</p>");

let toamr =  1200;
let obmar = +prompt("Enter your marks");
let percen = (obmar/1200)*100;

document.write("<h2>Marks Sheet</h2>");
document.write("Total Marks : " + toamr + "<br>");
document.write("Marks obtained : " + obmar + "<br>");
document.write("Percentage : "+ percen + "%" + "<br>");

let usdo = +prompt('Pleas enter United States Dollar');
let pkr = 279*10;

let sr = +prompt('Pleas enter Saudi Riyal') 
let pkr1 = 28*25;

document.write("<h2>Currency in PKR</h2>");
document.write('Total currency in PKR : '+(usdo + pkr) + (sr + pkr1));

let add = +prompt('To add enter a number');
let mul = +prompt('To multipiy enter a number');
let div = +prompt('To divide enter a number');

document.write(add*mul/div);

let Cuye = +prompt("Pleas enter your current age");
let Biye = +prompt("Pleas enter your birth age");

document.write('<h2>The Age Calculator</h2>');
document.write('Current Year : ' + Cuye + '<br>');
document.write('Birth Year : ' + Biye + '<br>' + '<br>');
document.write('<p>They are either ' + Cuye % Biye + ' or ' + (Cuye % Biye + 1 )+ ' year old');

let Rad = +prompt("Pleas enter radius");
let cir = 3.14;
let are = 3.14;

document.write("<h2>The Geometrizer</h2>");
document.write("Radius of a circle : " + Rad + '<br>');
document.write("The circumference is : " + (2*cir)*Rad  + '<br>');
document.write("The area is : " + (are * Rad * Rad));

let a = +prompt("Enter a number");
document.write("Result:"+'<br>');
document.write("The valu of a is : " + a + '<br>'+ '<hr>');

document.write('The value of ' + '++a ' + 'is : ' + ++a + '<br>');
document.write('Now the value of ' + ' a ' + 'is : ' + a + '<br>' + '<br>');

document.write('The value of ' + 'a++ ' + 'is : ' + a + '<br>');
document.write('Now the value of ' + ' a ' + 'is : ' + ++a + '<br>' + '<br>');

document.write('The value of ' + '--a ' + 'is : ' + --a + '<br>');
document.write('Now the value of ' + ' a ' + 'is : ' + a + '<br>' + '<br>');

document.write('The value of ' + 'a-- ' + 'is : ' + a-- + '<br>');
document.write('Now the value of ' + ' a ' + 'is : ' + a + '<br>' + '<br>');


let A = 2 
let b = 1;
let Result = --A;
document.write('a is ' + A + '<br>');
document.write('b is '+ b + '<br>');
document.write('result is ' + Result + '<br>' + '<br>');

let Result1 = --a - --b;
document.write('a is ' + a + '<br>');
document.write('b is '+ b + '<br>');
document.write('result is ' + Result1 + '<br>' + '<br>');


let Result2 = --a - --b + ++b;
document.write('a is ' + a + '<br>');
document.write('b is '+ b + '<br>');
document.write('result is ' + Result2 + '<br>' + '<br>');

let Result3 = --a - --b + ++b + b--;
document.write('a is ' + a + '<br>');
document.write('b is '+ b + '<br>');
document.write('result is ' + Result3 + '<br>');

let fs = prompt("What is your favorite biscuits?")
let cage = +prompt("What is your current age?");
let emage = +prompt("Enter a estimated maximum age");
let as = +prompt("Amount of snacks per day");

document.write("<h2>The Lifttime Supply Calculator</h2>");
document.write("Favorite Snack : " + fs + '<br>');
document.write("Current Age : " + cage + '<br>');
document.write("Estimated Maximum Age: " + emage + '<br>');
document.write("Amount of snack per day : " + as + '<br>' + '<br>');

document.write("You will need " + cage%emage+as + fs + " to last you until the ripe old age of " + emage);
