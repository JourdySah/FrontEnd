// IIFE & Callback Function

// 1. IIFE (Immediately Invoked Function Expression) atau self-executing anonymous function

(function () {
    console.log("Hello world");
})();

//With parameter & return value

let output = (function (fullname) {
    return "Hello " + fullname;
})("John Doe");

console.log(output);

// 2. Callback Function
//    function passed into another function as an argument
// function greetings(Callback){
//     Callback(); 
// }

// function as arguments must be a anonymous function
// greetings(function (){
//     console.log("Hello callback");
// });

// callback function with parameter & return value
function greetings(Callback){
    let output = Callback('Johnny depp');
    return output;
}


let output2 = greetings(function (FullName){
    return "Hello " + FullName;
});

console.log(output2)

//Exercise 01
//Buatlah program untuk menghitung BMI dengan menggunakan
//IIFE & Callback Function. Bisa dilihat di mini exercise sebelumnya
