//Destructuring & Module
//1. Destructuring Array
// const numbers = [1,2,3,4,5]; //Structuring

// let num1 = numbers[0];
// let num2 = numbers[1];
// let num3 = numbers[2];
// let num4 = numbers[3];
// let num5 = numbers[4];

//Destructuring ES6
// const [num1, num2, num3, num4, num5] = numbers;
// console.log(num1, num2, num3, num4, num50);

// Destructuring Array sebagian item saja
// const [, , num30, ,] = numbers;
// console.log(num30);

// Destructuring menggunakan rest parameter
// const [num11, num21, ...rest] = numbers;
// console.log(num11, num21, rest);

//Destructuring Object
// const student = {
//     fullName : "John",
//     age : 25,
//     status : "active",
// };

// const fullName = student.fullName;
// const age = student.age;
// const status = student.status;

// const {fullName, age, status} = student;
// console.log(fullName, age, status)

// Destructuring object sebagai item
// const {age} = student;
// console.log(age)

// Destructuring object dengan rest parameter


// const {fullName, ...rest} = student
//===========================================================================================================

// Mini exercise
// Cari di exercise 4 di bagian mana kita dapat melakukan
//destructuring

// __________________________________________________________________________________________________
//  Module

import {student, numbers} from "./data.js"

console.log(student);
console.log(numbers);

