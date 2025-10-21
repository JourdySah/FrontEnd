// Asynchronous JavaScript

// Synchronous -> single thread => istilah lain (blocking)
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3");  // Jika proses ini memakan waktu lama maka akan terblock
// console.log("Proses 4");

// Asynchronous -> multi threan => non blocking
// 1. Parallel
// setTimeout(() => {
//     console.log("Proses 1");
// }, 5000);

// setTimeout(() => {
//     console.log("Proses 2");
// }, 2000);
// setTimeout(() => {
//     console.log("Proses 3");
// }, 4000);
// setTimeout(() => {
//     console.log("Proses 4");
// }, 1000);

// Concurrent
// setTimeout(() => {
//     console.log("Proses 1");
//     setTimeout(() => {
//         console.log("Proses 2");
//         setTimeout(() => {
//                 console.log("Proses 3");
//                 setTimeout(() => {
//                     console.log("Proses 4");
//                     setTimeout(() => {
//                         console.log("Proses 5");
//                 }, 3000);
//             }, 3000);
//         }, 3000);
//     }, 3000);
// }, 3000);

// Promise
// let condition = true
// const newPromise = new Promise((resolve, reject) => {
//     if(condition) {
//         resolve("Berhasil")
//     } else {
//         reject("Gagal")
//     }     
// });

// Cara mengunakan promise
// 1. then - catch
// newPromise
//     .then(result => `${result} !!!`)
//     .then(result2 => console.log(result2))
//     .catch((errror) => console.log(error));

// 2. Async/await
// Harus dibuat di dalam fungsi
// const getPromise = async () => {
//     const result = await newPromise;
//     console.log(result);
// };

// getPromise();

// Simulasi fetch data API dari  JSONPlaceholder
fetch ("https://jsonplaceholder.typicode.com/users")
    .then((Response) => Response.json())
    .then((json) => console.log(json));

// Mini exercise
// Ganti fetch then-catch menjadi async/await
// tampilkan field name saja
const getData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const json = await response.json();
    json.forEach(({ name }) => console.log(name));
};

getData();