
// 1. IIFE 

let kategori = (function(berat, tinggi) {
    let bmi = berat / (tinggi * tinggi);
    return bmi > 25 ? "Kelebihan berat badan" : "Berat badan anda normal";
})(40, 1.77);

console.log(kategori);


// 2. Callback Function

function calculateBMI(berat, tinggi, callback) {
    let bmi = berat / (tinggi * tinggi);
    return callback(bmi);
}

let kategoriCall = calculateBMI(40, 1.77, function(bmi) {
    return bmi > 25 ? "Kelebihan berat badan" : "Berat badan anda normal";
});

console.log(kategoriCall);
