// Quitar el loader al cargar
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1500);
});

// Función de contraseña
function checkPassword() {
    const passInput = document.getElementById('password').value;
    const correctPass = "1303"; // CAMBIA ESTO por tu clave real o fecha especial

    if (passInput === correctPass) {
        document.getElementById('login-screen').style.display = 'none';
        const mainSite = document.getElementById('main-site');
        mainSite.style.display = 'block';
        
        // Animación de entrada suave
        mainSite.style.opacity = '0';
        let op = 0;
        let timer = setInterval(function () {
            if (op >= 1){ clearInterval(timer); }
            mainSite.style.opacity = op;
            op += 0.1;
        }, 50);
    } else {
        document.getElementById('hint').innerText = "❌ Esa no es nuestra clave, amor...";
        document.getElementById('hint').style.color = "#ff4757";
    }
}

// Reproductor de música
function playSong(path) {
    const player = document.getElementById('player');
    player.src = path;
    player.play();
}

// Interacción de corazones al azar (Opcional)
document.addEventListener('click', (e) => {
    if(document.getElementById('main-site').style.display === 'block') {
        const heart = document.createElement('div');
        heart.innerHTML = '💜';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.animation = 'fadeOutUp 1s forwards';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
});