// =========================
// ALERT SELAMAT DATANG
// =========================

// Fungsi:
// Menampilkan pesan pop-up saat website pertama kali dibuka

alert("Selamat Datang di Website Kelurahan Desa Jiwan 😊");



/* =========================
   SMOOTH SCROLL NAVBAR
========================= */

// Fungsi:
// Membuat perpindahan menu navbar menjadi halus
// saat diklik menuju section tertentu

document.querySelectorAll('nav a').forEach(link => {

    // Menambahkan event klik pada setiap menu
    link.addEventListener('click', function(e){

        e.preventDefault();
        // Menghentikan perpindahan default HTML

        // Mengambil tujuan section dari href
        const target = document.querySelector(this.getAttribute('href'));

        // Scroll otomatis dengan animasi halus
        window.scrollTo({

            top: target.offsetTop - 70,
            // Posisi scroll dikurangi 70px agar tidak tertutup navbar

            behavior: 'smooth'
            // Efek scroll halus

        });

    });

});



/* =========================
   EFEK ANIMASI CARD
========================= */

// Fungsi:
// Membuat card muncul perlahan saat discroll

const cards = document.querySelectorAll('.card');


// Event ketika halaman discroll
window.addEventListener('scroll', () => {

    cards.forEach(card => {

        // Mengambil posisi card dari atas layar
        const posisi = card.getBoundingClientRect().top;

        // Mengambil tinggi layar browser
        const layar = window.innerHeight;

        // Jika card sudah masuk layar
        if(posisi < layar - 100){

            // Card muncul
            card.style.opacity = "1";

            // Card bergerak ke posisi normal
            card.style.transform = "translateY(0)";
        }

    });

});



/* =========================
   STYLE AWAL CARD
========================= */

// Fungsi:
// Mengatur posisi awal card sebelum animasi muncul

cards.forEach(card => {

    // Card awalnya transparan
    card.style.opacity = "0";

    // Card berada sedikit di bawah
    card.style.transform = "translateY(50px)";

    // Durasi animasi
    card.style.transition = "0.6s";

});