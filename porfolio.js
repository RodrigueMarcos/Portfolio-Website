// Selección de elementos
const modeBtn = document.getElementById('mode-btn');
const currentTheme = localStorage.getItem('theme');

// Comprobar si hay un tema guardado previamente por el usuario
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        modeBtn.textContent = '☀️';
    }
}

// Escuchar el evento click en el botón de cambio de tema
modeBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        modeBtn.textContent = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        modeBtn.textContent = '☀️';
    }
});

// Opcional: Animación suave al hacer scroll (Para navegadores antiguos)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});