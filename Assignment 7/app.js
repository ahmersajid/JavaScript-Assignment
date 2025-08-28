let JS = [];
console.log(JS)

let st = ["hi"];
console.log(st);

let num = [1,2,5];
console.log(num);

let bol = [true,false];
console.log(bol);

let mix = ["hi",1,2,5,true,false];
console.log(mix); 

let mob = [+9203009217811];
console.log(mob);

let qua = ['Qualifications' + '<br>' + '<br>' + '1)SSC' + '<br>' + '2)HSC' + '<br>' + '3)BSC' + '<br>' + '4)BCOM' + '<br>' + '5)MS' + '<br>' + '6)PHD'];
console.log(qua);
document.write(qua);

let move = ['<h2>Top movies of 2015</h2>' + '<br>' + '1)Avengers : Age of Ultron' + '<br>' + '2)Spectre' + '<br>' + '3)Jurassic World' + '<br>' + '4)Inside Out'];
console.log(move);
document.write(move);

let car = ['<h2>Favorite Car</h2>'+ '<br>' +
           'Audi','Volvo','Ford','lamborghini'+ '<br>' +  '<br>' +
           'First index of the array : 0' + '<br>' +
           'Car at first index of the array : Audi' + '<br>' +
           'last index of the array : 3' + '<br>' +
           'Car at last index of the array : lamborghini' + '<br>' + '<br>' + '<br>'
];
console.log(car);
document.write(car);

let soc = ['Score of Michael is 320.Percantage : 64%' + '<br>' +
           'Score of John is 230.Percantage : 46%' +'<br>' +
           'Socre of Tony is 480.Percentage : 96%'
];
console.log(soc);
document.write(soc + '<br>' + '<br>');


let ascending = ['320','230','480','120'];
document.write('Scores of Students : ' + ascending + '<br>');
ascending.reverse(ascending);
document.write('Ordered Scores of Students : ' + ascending[0]+','+ascending[2]+','+ascending[3]+','+ascending[1] + '<br>'+ '<br>');

let fruit = ['strawberry','apple','orange','banana']
document.write('Fruits list:' + '<br>' + fruit + '<br>' + '<br>');

document.write('Ordered fruits list:' + '<br>' + fruit[1]+','+fruit[3]+','+fruit[2]+','+fruit[0] + '<br>' + '<br>');

let city = ['Karachi','Lahore','Islamabed','Quetta','Peshawar'];

document.write("Cities List:" + '<br>' + city + '<br>' + '<br>');

document.write("Selected cities list" + '<br>' + city[2]+','+city[3]+ '<br>' + '<br>');

let myname = ["Muhammad","Ahmer","Sajid"];
document.write('Array:' + '<br>' + myname + '<br>' + '<br>');

let myname1 = myname.join(" ");
document.write("String:" + '<br>' + myname1 + '<br>' + '<br>');

let value = [];


let inp1 = prompt('enter something');
let inp2 = prompt('enter something');
let inp3 = prompt('enter something');
let inp4 = prompt('enter something');

document.write('Device' + '<br>');
value.push(inp1);
value.push(inp2);
value.push(inp3);
value.push(inp4);
document.write(value + '<br>' + '<br>');

value.reverse(value)
document.write("out:" + '<br>' + value + '<br>' + '<br>');

let vehicle = ['Car','Bike','Airplan']
let ele = ` 
<select>
    <option>${vehicle[0]}</option>
    <option>${vehicle[1]}<option>
    <option>${vehicle[2]}<option>     
</select>
`;
document.write(ele);


