// Cuenta atrás hasta una fecha objetivo
function startCountdown(targetDate) {
    const countdown = document.getElementById('countdown');
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        if (distance < 0) {
            countdown.innerHTML = '¡La oferta ha terminado!';
            return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        countdown.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Fecha objetivo: 7 días desde hoy
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 7);
startCountdown(targetDate.getTime());