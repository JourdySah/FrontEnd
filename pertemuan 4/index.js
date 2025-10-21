//JavaScript Function

// cara 1. Function Declarition
// function greetings(){
//     console.log("Hello world")
// }
// greetings() //call function

//cara 2. Function expression
// let greetings2 = function(){
//     console.log("Hello world 2")
// }
// greetings2()

//          Function With return value (output) and argumetn (input)
// cara 1.
// function greetings3(fullName){ // fullName di sebut parameter
//     return "Hello " + fullName
// }
// let output = greetings3("John Doe") // John Doe adalah argument
// console.log(output)

// cara 2.
// const greetings4 = function(fullName){
//     return "Hello " + fullName
// }
// let output2 = greetings4("Jorrr")
// console.log(output2)

//Global, local, block scope variable
// let x = 10 // global variable
// console.log(x)
// function func1(){
//     let y = 20 //Local variable
//     console.log(x)
//     console.log(y)
//     if(true){
//         let z = 30 //Block variable
//         console.log(x)
//         console.log(y)
//         console.log(z)
//     }
// }
// func1()

// mini exercise
//Buatlah fungsi yang menghitung BMI dimana input adalah berat & tinggi
// dan outputnya BMI

function bmi(beratBadan, tinggiBadan){
    return beratBadan / (tinggiBadan*tinggiBadan)
}
let bmi = bmi(40, 1.77)
let kategori1 =  BMI >= 25 ? "kelebihan berat badan" : "berat badan anda normal"
console.log(Kategori1)

//pelajari dirumah tentang IIFE & calllback function

