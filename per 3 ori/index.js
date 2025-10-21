//variable & operator
//1. JavaScript Variable

// let fullName = "John Doe" //camel case *
// let full_Name = "John Doe" //snake case
// let FullName = "John Doe" //pascal case

// let    = bisa diganti
// const  = tidak bisa diganti

// console.log(fullName)
// const gender = "Male" //string
// let age = 30 //number integer
// let weight = 96.6 //number float
// let isMarried = true //Boolean
// let grade = null
// let address //undefind

// console.log(gender, age, weight, isMarried, grade, address)

//2. JavaScript Operator
//a. Arithmetic Operator (+, -, *, /, %, **)

// let bil1 = 20
// let bil2 = 5
// console.log(bil1 + bil2)
// console.log(bil1 - bil2)
// console.log(bil1 * bil2)
// console.log(bil1 / bil2)
// console.log(bil1 % bil2)
// console.log(bil1 ** bil2)

//mini exercise
//buatlah program yang menghitung luas segitiga
//dimana luas adalah 5 dan tinggi adalah 5 dan tampilkan hasilnya

let luas = 5
let tinggi = 5
console.log(0.5 * luas * tinggi)

//b. assignmet operator (=, +=, -=, *=, /=)
let bilangan = 5
bilangan = bilangan + 10 //15
bilangan += 5 //20
console.log(bilangan)

//c. string operator (+) stirng concatination
let firstName = "John"
let lastName = "Doe"

let fullName = firstName + " " + lastName
console.log(fullName)

//d. Relational operator (==, ===, <=, >=, <, >, !=)
let bill1 = 10
let bill2 = "10"
let bill3 = 5

console.log(bill1 == bill2) //True "karena hanya cek nilai"
console.log(bill1 === bill2) //False 
console.log(bill1 > bill3) // True
console.log(bill1 < bill3) // False

//e. logical operator (&&, ||, not) "and, or, not"
console.log(true && true) //false
console.log(true && false)
console.log(false && true)
console.log(false && false)

//f. ternary operator (?, :) "if, else" dalam satu baris
let age = 16
let isEligible = age >= 17 ? "bisa buat ktp" : "belum bisa buat ktp"
console.log(isEligible)

//mini excercise
//buat program ang menginutng BMI (body mass index)
//rumus BMI : berat badan / (tinggi badan * tinggi badan)
//tampilkan hasilnya jika BMI > 25 -> kelebihan berat badan, BMI <- 25 berad badan anda normal

let beratBadan = 40
let tinggiBadan = 1.7
let BMI = beratBadan / (tinggiBadan*tinggiBadan)
kategori = BMI >= 25 ? "kelebihan berat badan" : "berat badan anda normal"
console.log(kategori)
