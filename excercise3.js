//Question 11
var marks=85;
if(marks>=90 && marks<=100){
    console.log('Grade: A')
} else if(marks>= 80 && marks<=89){
    console.log('Grade: B')
} else if(marks>=70 && marks<=79){
    console.log('Grade: C')
}else if(marks>=60 && marks<=69){
    console.log('Grade: D')
}else{
    console.log('Grade: F')
}

//Question 12
var length= 5;
var width= 10;
var a= length*width;
var b= 2*(length+width)
console.log("Area: "+ a)
console.log('Perimeter: '+ b)

//QUestion 13
let year=2024;
if(year%4==0){
    console.log("It' a leap year")
}else if(year%100==0 && year%400==0){
    console.log("It's a leap year")
}else{
    console.log("It's not a leap year")
}

//Question 14
let number=47;
if(number%3==0 && number%5==0){
    console.log("It's divisible by both 3 and 5")
}else if(number%3==0){
    console.log("It's divisible by 3")
}else if(number%5==0){
    console.log("It's divisible by 5")
}else{
    console.log("It's not  divisible by 3 and 5")
}

//QUestion 15
let subject1=75;
let subject2=85;
let subject3=92;
let average=(subject1+subject2+subject3)/3;
if(average>=90){
    console.log("Excellent!")
}else if(average>=75){
    console.log("Good!")
}else if(average>=60){
    console.log("Average")
}else{
    console.log("Needs Improvement")
}