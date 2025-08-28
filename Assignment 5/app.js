let usernam = prompt("Pleas enter your name");
document.write("Hi " + usernam);

let Table = +prompt("Enter a number to print its multiplication table");

document.write("<h2>Mulitiplication table of 7</h2>");
let count = 1;
if (Table) { 
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
document.write(
    Table + "x" + count + "=" + Table * count++ + "<br>"
);
}
else if (Table=5) {
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
    document.write(
        Table + "x" + count + "=" + Table * count++ + "<br>"
    );
}

let citnam = prompt("Pleas enter your city");
document.write("Walcome to the city of lights");

let gander = prompt("What is your sex");

if (gander === 'male'){
document.write("Good Morning Sir");
}
else if (gander === 'female') {
document.write("Good Morning Ma'am");
}

let sc = prompt("Signal color");

document.write('message' + '<br>' + '<br>');
if (sc === 'red') {
    document.write('vehicles must stop');
}
else if  (sc === 'yellow') {
    document.write('vechicles should get ready to move');
}
else if (sc === 'green') {
    document.write('vehicles can move now');
}

let mage = +prompt("What is your max age");
let cage = +prompt("What is your current age");

if (cage <= mage) {
   document.write("You are welcome"); 
}

let fule = +prompt("What is your fule level");

if (fule <= '0.24') {
   document.write("Pleas refill the fule in your car"); 
}

let a = 4;
if (++a === 5) {
    alert("given condidion for variable a is ture");
}

let b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

let c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}

let materialCost = 20000;
let laborCost =2000;
let totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

if (true) {
    alert("True")
}

if (false) {
    alert(False);
}

if ("car" < "car") {
    alert("car is smaller then cat");
}

let marks = +prompt("Enter your exam percentage");



let obtainedMarks = +prompt('Enter your obtanined marks');
let totalMarks = +prompt("Enter your total marks");
let percentag = obtainedMarks / totalMarks * 100
let grade, remarks;

if (percentag >= 80) {
    grade = "A+";
    remarks = "Excellant";
}

else if (percentag >= 70 && percentag < 80) {
    grade = "A";
    remarks = "Good";
}

else if (percentag >= 60 && percentag < 70) {
    grade = "B"
    remarks = "Weldon"
}

else if (percentag >= 50 && percentag < 60) {
    grade = "C"
    remarks = "Keep it up"
}

else if (percentag >= 40 && percentag < 50) {
    grade = "D"
    remarks = "Work Hard"
}

else if (percentag >= 33 && percentag < 40) {
    grade = "E"
    remarks = "You need improvement"
}

else {
    grade = "F"
    remarks = "Batter luck next time" 
}

document.write("<h2>Marks Sheet</h2>");
document.write("<br/>");

document.write("Total marks : " + totalMarks);
document.write("<br/>");

document.write("Marks obtained : " + obtainedMarks);
document.write("<br/>");

document.write("Parcentage : " + percentag+'%');
document.write("<br/>");

document.write("Grade : " + grade);
document.write("<br/>");

document.write("Remark : " + remarks);

let prd1 = prompt("product name");
let prd2 = prompt("another product name");
let price1 = +prompt("Enter price of first product");
let price2 = +prompt("Enter price of second product");
let qty1 = +prompt("Enter quantity of first product");
let qty2 = +prompt("Enter quantity of second product");
let shipping = +prompt("Enter shipment charges");
let discount = +prompt("Enter discount rate");

document.write("<h2>Shopping Cart</h2>" + "<br>" + "<br>")

document.write("<p>Price of " + prd1 + " is " + price1 + "</p>");
document.write("<p>Quantity of " + prd1 + " is " + qty1 + "</p>" );

document.write("<p>Price of " + prd2 + " is " + price2 + "</p>");
document.write("<p>Quantity of " + prd2 + " is " + qty2 + "</p>");

document.write("<p>Shipping Charges : " + shipping + "</p>");
let totalCost1 = (price1 * qty1) + (price2 * qty2) + shipping;
document.write("<p>Total Price : " + totalCost1 + "</p>");

let discountedPrice = totalCost1 - (totalCost1 / 100 * discount);
document.write("<p>Discounted Price : " + discountedPrice + "</p>");
