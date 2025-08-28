let message = prompt('Right a word to print');

for (i = 0; i < 5; i++) {
    console.log(message);
}
 
let num = ['1','2','3','4','5','6','7','8','9','10'];

for (i = 0; i < num.length; i++) {
     document.write('<br>' + num[i]);
}

document.write("<br>" + "<br>");

let tableName = prompt("Pleas enter a number to print a table");
let tableLimite = prompt("Enter a length of a table");

document.write("Mulitiplication table of " + tableName + '<br>' + 'Length ' + tableLimite + '<br>' + '<br>');

for (let count = 1; count <= tableLimite; count++) {
     document.write(`${tableName} x ${count} = ${tableName * count}`);
     document.write('<br>');
}

let PhoneName = ['Apple','Samsung','Motorola','Oppo','Huawei',];

for (i = 0; i < PhoneName.length; i++) {
     document.write('<br>' + PhoneName[i]);
     document.write('<br>');
}

let fruits = ['Apple','banana','mango','orange','strawberry'];

for (i = 0; i < fruits.length; i++) {
     document.write('<br>' + fruits[i]);
}

document.write('<br>');

let fruits1 = ['Element at index 0 is Apple','Element at index 1 is banana','Element at index 2 is mango','Element at index 3 is orange','Element at index 4 is strawberry']
for (i = 0; i < fruits1.length; i++) {
 document.write('<br>' + fruits1[i]);
}

document.write("<br>" + "<br>");

let inpCount = prompt('How many time you want to add');
let items = [];

for (let i = 0; i < inpCount; i++) {
    let item = prompt ('enter an item');
    items.push(item); 
}

document.write(`Number of Items: ${items.length}`);
document.write('<br>');
document.write(`Items :  <br> ${items}`);

let num1 = [1,2,3,4,5,6,7,8,9,10];

for (i = 9; i < num1.length; ++i) {
     document.write('counting:' + '<br>' + '<br>');
     document.write(num1 + '<br>' + '<br>'); 

     num1.reverse  (num1);
     document.write('Reverse counting:' + '<br>' + '<br>');
     document.write(num1+ '<br>' + '<br>');
      
       document.write('Even:'); 

     for (let i = 0; i < num1.length; i += 1) {
         if (i % 2 !== 0)
             document.write(` <br> ${i}`);
        
     }
       
     document.write('<br>' + '<br>');

     document.write('Odd:');

     for (let i = 0; i < num1.length; i += 1) {
            
          if (i % 2 == 0)
          
              document.write(`<br> ${i}`); 
              
     }

     document.write('<br>' + '<br>');

     for (i = 0; i <= num1.length; ++i) {
     
          document.write(`${i}  K`); 
     }     

} 

document.write("<br>" + "<br>");

let bakeryitem = ['cake','apple pie','cookie','chips','patties']
let userWish = prompt("What do you want to eat");
userWish = userWish.toLowerCase();

if (bakeryitem.includes(userWish)) {
    document.write( userWish + " is available at index " + bakeryitem.indexOf(userWish) +  " in our bakery");
}
else {
     document.write("We are sorry. " +  userWish + " is not available in our bakery");
}

document.write("<br>" + "<br>");

let numArr = [20,40,60,80,100];
let lrgNum;
let smlNum;

document.write("<br>" + "<br>");

for (i = 0; i < numArr.length; i++) {
    let currentNum = numArr[i];
    if (!lrgNum || currentNum > lrgNum) {
        lrgNum = currentNum;
    }

    if (!smlNum || currentNum < smlNum) {
        smlNum = currentNum;
    }
}

document.write("Array items: " + numArr + '<br>');
document.write("The Largest number is " + lrgNum + '<br>' + '<br>');

document.write("Array items: " + numArr + '<br>');
document.write("The smallest number is " + smlNum + '<br>' + '<br>');

document.write("Array items: " + numArr + '<br>');
document.write("The Largest number is " + lrgNum + '<br>' );
document.write("The smallest number is " + smlNum + '<br>');

let tableName1 = prompt('Enter a number of table');
let tableLimite1 = prompt('Enter a number of tableLimite');

for (let count = 1; count <= tableLimite1; count++) {
    document.write(` ${tableName1 * count}`); 
    document.write('<br>');
}

document.write("<br>" + "<br>");

let student = ["Ahmer","Osaid","Zaid"];
let scores = [100,90,80];
   let ele = `
    <table>

        <tr>
            <th>student</th>
            <th>scores</th>
        </tr>

      <tr>
            <td>Ahmer</td>
            <td>100</td>
       </tr>

        <tr>
            <td>Osaid</td>
            <td>90</td>
        </tr>

        <tr>
             <td>Zaid</td>
            <td>80</td>
        </tr>

    </table>
   
   `
  document.write(ele);

  document.write("<br>" + "<br>");

let  dimArr = [[1,2,3],[4,5,6],[7,8,9]];

for (let i = 0; i < dimArr.length; i++) {
    
     let insideArr = dimArr[i];

     for (let j = 0; j < insideArr.length; j++) {
           document.write(insideArr[j] + '<br>');
      }
}
 
document.write("<br>");

 let number = prompt("Enter a number");

 for (let i = 0; i < number.length; i++) {
     document.write(number * number / 100);
 }

for (let i = 0; i <= 20; i++) {

   if (i % 2 == 0) {
    document.write([i] + " is even" + '<br>')
   }
   if (i % 2 !== 0) {
    document.write([i] + " is odd" + '<br>')
   }

}

document.write("<br>" + "<br>");

let calOdd = [1*3*5*7];
document.write("The product of the odd integers form 1 to 7 is " + calOdd);