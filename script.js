// --- Fungsi Navigasi Halaman ---
let currentPage = 'page1';

function nextPage(targetPageId) {
    const currentPageElement = document.getElementById(currentPage);
    const targetPageElement = document.getElementById(targetPageId);
    
    // Menonaktifkan event listener tombol No saat halaman berpindah dari page3
    if (currentPage === 'page3') {
        const noButton = document.getElementById('no-button-page3');
        if (noButton) {
            noButton.removeEventListener('mouseover', moveNoButton);
            // Reset posisi tombol 'No' agar normal jika kembali
            noButton.style.position = 'relative'; 
            noButton.style.transform = 'none';
        }
    }

    // Animasi keluar
    currentPageElement.style.opacity = '0';
    
    // Ganti halaman setelah transisi
    setTimeout(() => {
        currentPageElement.classList.remove('active');
        currentPageElement.style.display = 'none';

        currentPage = targetPageId;

        // Tampilkan halaman baru
        targetPageElement.style.display = 'flex';
        // Animasi masuk
        setTimeout(() => {
            targetPageElement.classList.add('active');

            // --- Logika Khusus Halaman Baru ---
            
            // Halaman 3: Aktifkan efek tombol No yang bergerak
            if (targetPageId === 'page3') {
                setupNoButtonAnimation();
            }

            // Halaman 7: Trigger animasi menulis (posisi akhir 'a wish for u')
            if (targetPageId === 'page7') {
                startTypingAnimation();
            }
        }, 50); 
    }, 500); 
}


// --- Fungsi Kotak Password (Halaman 2) ---
// Ganti '1010' dengan 4 digit tanggal lahir yang benar.
const CORRECT_PASSWORD = '1210'; 
const passwordInputs = ['pass1', 'pass2', 'pass3', 'pass4'];

function focusNext(currentInput, nextInputId) {
    if (currentInput.value.length === currentInput.maxLength) {
        if (nextInputId) {
            document.getElementById(nextInputId).focus();
        }
    }
}

function checkPassword() {
    let enteredPassword = '';
    passwordInputs.forEach(id => {
        enteredPassword += document.getElementById(id).value;
    });

    const messageElement = document.getElementById('password-message');

    if (enteredPassword.length === CORRECT_PASSWORD.length) {
        if (enteredPassword === CORRECT_PASSWORD) {
            messageElement.textContent = 'Password Benar! 🎉';
            messageElement.style.color = 'green';
            // Pindah ke Halaman 3 (Pilihan YES/NO)
            setTimeout(() => {
                nextPage('page3');
            }, 1000);
        } else {
            messageElement.textContent = 'Password Salah. Coba lagi.';
            messageElement.style.color = 'red';
            // Kosongkan input setelah salah
            passwordInputs.forEach(id => { document.getElementById(id).value = ''; });
            document.getElementById(passwordInputs[0]).focus();
        }
    }
}


// --- Fungsi Animasi Menulis Teks (Halaman 7 - Posisi Akhir) ---
const WISH_TEXT = "halooo hannn, i hope good things always follow you. may the universe guide you and make your dreams easier to reach. whatever you wish for today, may it come true. \n\neven when things don't go your way, don't give up on yourself. remember: you are loved and appreciated, always. happy birthday!";

function startTypingAnimation() {
    const textElement = document.getElementById('writing-text');
    const container = document.querySelector('.writing-container');
    const nextButton = document.getElementById('next-button-page3'); // Tombol 'Klaim Kado Spesial'

    // Pastikan tombol disembunyikan saat memulai
    nextButton.classList.remove('fade-in-button');
    nextButton.classList.add('hidden-button');

    textElement.textContent = ''; 
    textElement.style.visibility = 'visible';
    container.classList.add('typing-active');

    let i = 0;
    const speed = 50; // Kecepatan mengetik

    function typeWriter() {
        if (i < WISH_TEXT.length) {
            if (WISH_TEXT.charAt(i) === '\n') {
                textElement.innerHTML += '<br>';
            } else {
                textElement.innerHTML += WISH_TEXT.charAt(i);
            }
            i++;
            setTimeout(typeWriter, speed);
        } else {
            container.classList.remove('typing-active'); 
            // Tampilkan tombol "Klaim Kado Spesial" setelah teks selesai
            nextButton.classList.remove('hidden-button');
            nextButton.classList.add('fade-in-button');
        }
    }

    typeWriter();
}

// --- Fungsi Tombol 'No' yang Bergerak (Halaman 3) ---

// Fungsi untuk menggerakkan tombol No secara acak
function moveNoButton(event) {
    const button = event.target;
    const container = button.closest('.button-group');
    
    // Pastikan tombol memiliki posisi absolut agar bisa digerakkan
    button.style.position = 'absolute';
    button.style.transition = 'transform 0.1s ease-out';

    // Dapatkan batas container (content-box) untuk pergerakan
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Jarak aman dari tepi container (10px)
    const margin = 10;
    
    // Perhitungan rentang pergerakan X dan Y relatif terhadap posisi awal
    const maxMoveX = containerRect.width - buttonRect.width - margin * 2;
    const maxMoveY = containerRect.height - buttonRect.height - margin * 2;
    
    // Hitung offset acak (di rentang yang lebih kecil agar tidak terlalu jauh)
    // Rentang pergerakan -25% sampai +25% dari lebar/tinggi area gerak
    const randomX = Math.floor(Math.random() * (maxMoveX / 2)) - (maxMoveX / 4); 
    const randomY = Math.floor(Math.random() * (maxMoveY / 2)) - (maxMoveY / 4);
    
    // Terapkan transform
    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
}


// Fungsi untuk setup tombol dan event listener
function setupNoButtonAnimation() {
    // Cari semua tombol di Halaman 3
    const buttons = document.querySelectorAll('#page3 .button-group .pink-button');
    
    // Tombol "mmm no sowwy" adalah tombol kedua (index 1)
    const noButton = buttons[1];
    if (!noButton) return; // Keluar jika tombol tidak ditemukan

    // Beri ID pada tombol 'No' agar CSS dan JS bisa menargetkannya
    noButton.setAttribute('id', 'no-button-page3'); 

    // Tambahkan event listener untuk menggerakkan tombol saat kursor mendekat
    noButton.addEventListener('mouseover', moveNoButton);
}

// Panggil setup untuk tombol No saat halaman pertama kali dimuat jika itu adalah page3
if (currentPage === 'page3') {
    setupNoButtonAnimation();
}
