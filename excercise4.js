//Question 16
let character='A';
if(character===character.toUpperCase()){
    console.log('It is an uppercase letter!');
}else if(character===character.toLowerCase()){
    console.log("It's a lowercase letter!");
}else{
    console.log("It's neither a lowercase or an uppercase letter!");
}

//Quetion 17
let age=25;
let hasLicense=true;
if(age>=18 && hasLicense===true){
    console.log("Can drive!")
}else{
    console.log("Can't drive!")
}

// Question 18
let totalAmount=1000;
let isMember=false;
if(isMember===true){
    a= totalAmount - (20/100 * totalAmount)
    console.log(a);
}else{
    b=totalAmount - (5/100 * totalAmount)
    console.log(b);
}

//Question 19
let number=15;
let a= number%3;
for (a<=number;a++;){
    console.log(a)
}

//Question 20
let hour=14;
if(hour>=5 && hour<=11){
    console.log("Good Morning")
}else if(hour>=12 && hour<=17){
    console.log("Good afternoon")
}else if(hour>=18 && hour<=21){
    console.log("Good Evening")
}else if(hour>=22 && hour<=4){
    console.log("Good Night")
}
