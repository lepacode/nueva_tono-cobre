// ---------------------- temporizador -------------------------
function updateTimer() {
    const targetDate = new Date("july 4, 2026 21:00:00").getTime();
    const currentDate = new Date().getTime();
    const timeRemaining = targetDate - currentDate;

    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);




// ---------------- MUSICA -----------------
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('audio-musica');
    const icons = document.querySelectorAll('.music__icon');
    const rebobinarIcon = icons[0];
    const playIcon = icons[1];
    const pauseIcon = icons[2];
    const adelantarIcon = icons[3];

    if (!audio) {
        alert('No se encontró el elemento de audio.');
        console.error('No se encontró el elemento de audio.');
        return;
    } else {
        console.log('Elemento de audio encontrado:', audio);
    }

    if (pauseIcon) pauseIcon.style.display = 'none';

    if (playIcon) {
        playIcon.addEventListener('click', () => {
            console.log('Play presionado');
            audio.muted = false;
            audio.volume = 1;
            audio.play().then(() => {
                console.log('Audio reproduciéndose');
            }).catch(e => {
                alert('No se pudo reproducir la música. Verifica que el archivo exista y que tu navegador permita la reproducción.');
                console.error('Error al reproducir audio:', e);
            });
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        });
    }

    if (pauseIcon) {
        pauseIcon.addEventListener('click', () => {
            console.log('Pause presionado');
            audio.pause();
            pauseIcon.style.display = 'none';
            playIcon.style.display = 'block';
        });
    }

    if (rebobinarIcon) {
        rebobinarIcon.addEventListener('click', () => {
            audio.currentTime = Math.max(0, audio.currentTime - 10);
        });
    }

    if (adelantarIcon) {
        adelantarIcon.addEventListener('click', () => {
            audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
        });
    }
});









// ----------------- CONFIRMACION ----------------


// Mostrar/ocultar los datos bancarios con transición

document.addEventListener('DOMContentLoaded', function () {
    // Constantes de números de WhatsApp
    const WHATSAPP_1 = '543816591298';
    const WHATSAPP_2 = '542216722022';
    const toggleBtn = document.getElementById('toggle__button');
    const aliasDiv = document.querySelector('.alias');
    const copiarBtn = document.querySelector('.alias__copiar');
    const aliasText = aliasDiv.querySelector('h5.alias');
    const overlay = document.getElementById('copiado-overlay');
    const lightbox = document.getElementById('copiado-lightbox');

    // Inicialmente oculto
    aliasDiv.classList.add('alias--hidden');

    toggleBtn.addEventListener('click', function () {
        aliasDiv.classList.toggle('alias--visible');
        aliasDiv.classList.toggle('alias--hidden');
    });

    copiarBtn.addEventListener('click', function () {
        // Copiar el texto del alias
        if (aliasText) {
            navigator.clipboard.writeText(aliasText.textContent.trim())
                .then(() => {
                    // Mostrar overlay y lightbox
                    overlay.classList.add('visible');
                    setTimeout(() => {
                        overlay.classList.remove('visible');
                    }, 1200);
                });
        }
    });


});
