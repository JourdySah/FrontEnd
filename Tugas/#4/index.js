import ambilDataUser from "./ambilDataUser.js";

ambilDataUser();

// Pertanyaan:
// Mengapa kita butuh .json() setelah fetch()?
// Jika API gagal merespons, bagaimana cara menambahkan error handling?

// Jawaban
// Kita membutuhkan .json() setelah fetch() karena fetch() hanya mengembalikan response object, bukan langsung data,
// data yang dikembalikan oleh API biasanya dalam format JSON (teks).

// Jika API gagal merespons, error handling dapat ditambahkan 
// dengan .catch() untuk menangkap error
