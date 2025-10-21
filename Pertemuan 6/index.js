// Array & Object in JavaScript

//   let student1 = "John";
//   let student2 = "Bob";
//   let student3 = "Lery";
//   let student4 = "Teri";

// Array
// Cara 1. Array Literal
let student = ["John", "Bob", "Lery", "Teri"];
let john = ["John", 30, true]; // Bisa beda tipe data

//Cara 2. Kata kunci "New"
let employees = new Array("John", "Bob", "Lery", "Teri");

console.log(student);
student[1] = "Edgar";
console.log(student[1]); // Akses element dalam aray melalui index
console.log(student.length); // Menampilkan panjang array

console.log(student[student.length - 1]); // Akses element terakhir dalam array

// Array Method
let array = [1, 2, 3, "Hello", false, true];

// 1. toString()        Mengubah array menjadi string
console.log(array.toString()); 

// 2. join()            Menambahkan string di tengah array
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));

//3. pop()              Menghapus element terakhir
array.pop();    
console.log(array);

//4. push()             Tambah element terakhir
array.push("Selamat pagi")
console.log(array)

// 5. shift()           Hapus element pertama
array.shift();
console.log(array)

// 6. shift()           Tambah element pertama
array.unshift("Selamat pagi");
console.log(array)

// 7. splice()
array.splice(3, 0, 4, 5);
console.log(array)

// 8. slice()
let number = array.slice(1, 5);
console.log(number)

// concat()             concatination/menggabungkan array
let num1 = [1,2,3];
let num2 = [4,5,6];
let num3 = [7,8,9];
let combineNum = num1.concat(num2, num3);
console.log(combineNum);


// Object
// Cara deklarasi object
let johnObj = {
    fullName: "John Doe", 
    age: 30,
    isActive: true,
    grade: [90, 80, 100],
    addres: {
        street: "Jl. Arnold Mononutu",
        citi: "Minahasa Utara",
        province: "Sulawesi Utara",
    },
    sayHello: function(){
        console.log("hello world");
    },
};
console.log(johnObj);

// Cara akses element dalam object
// Cara 1. Dot notation
console.log(johnObj.fullName);
johnObj.sayHello();
console.log(johnObj.addres.street)
console.log(johnObj.grade[1]);

// Cara 2. Bracket notation
console.log(johnObj['fullName']);
console.log(johnObj['grade'][0]); // array index
console.log(johnObj['addres']['street']); // nested object
johnObj["sayHello"](); // function

johnObj.job = "programmer"; // jika tidak ada maka tambah property baru
console.log(johnObj)

delete johnObj.isActive; // Menghapus property dalam object
console.log(johnObj)