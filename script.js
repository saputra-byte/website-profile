const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
    form.reset(); 
});

const toggleBtn = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

toggleBtn.addEventListener('click', () => {
    if (htmlElement.getAttribute('data-bs-theme') === 'dark') {
        htmlElement.setAttribute('data-bs-theme', 'light');
        toggleBtn.innerHTML = '<i class="bi bi-moon-fill"></i>';
    } else {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        toggleBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';
    }
});

