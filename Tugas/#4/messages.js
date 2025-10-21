import { helloWorld } from "./helloWorld.js";   
const messages = async () => {
    const msg = await helloWorld();
    console.log(msg);
}
messages();

// Pertanyaan
// Mengapa kita perlu menambahkan await di dalam messages?
// Apa yang terjadi jika await dihapus?
// Mengapa kita perlu menggunakan export dan import di sini?


// Jawaban
// karena await di gunakan  supaya hasil dari promise bisa di dapatkan

// output yang di dapatkan hanya object promise jika kita menghapus await

// karena export dan import di gunakan agar function bisa di akses lintas file