function atualizarTimer() {
    const dataInicio = new Date("2021-10-07T00:00:00");
    const agora = new Date();
    const diff = agora - dataInicio;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / 1000 / 60) % 60);
    const segundos = Math.floor((diff / 1000) % 60);
    document.getElementById("timer").innerHTML = `${dias} dias, ${horas}h ${minutos}m e ${segundos}s`;
}
setInterval(atualizarTimer, 1000);

const audio = document.getElementById('musica');
const btn = document.getElementById('playBtn');
function togglePlay() {
    if (audio.paused) { audio.play(); btn.innerHTML = "Pause ⏸️"; }
    else { audio.pause(); btn.innerHTML = "Play ▶️"; }
}

// CORREÇÃO: Capturando o toque na janela (client) e não na página
document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
        const offsetX = (Math.random() - 0.5) * 120;
        const offsetY = (Math.random() - 0.5) * 120;
        
        // Usamos clientX e clientY para coordenadas fixas da janela
        setTimeout(() => {
            criarElemento(e.clientX + offsetX, e.clientY + offsetY, '❤️', 'coracao-float');
            criarElemento(e.clientX + offsetX + 35, e.clientY + offsetY - 25, 'R+G', 'iniciais-float');
        }, i * 60);
    }
});

// Corações nas bordas mantidos
setInterval(() => {
    const x = Math.random() < 0.5 ? 40 : window.innerWidth - 80;
    const y = Math.random() * window.innerHeight;
    criarElemento(x, y, '❤️', 'coracao-float-side');
    criarElemento(x + 20, y + 15, 'R+G', 'iniciais-float-side');
}, 800);

function criarElemento(x, y, texto, classe) {
    const el = document.createElement('div');
    el.className = classe;
    
    // POSIÇÃO FIXA: left e top são relativos à janela
    el.style.left = x + 'px'; el.style.top = y + 'px';
    
    el.innerHTML = texto;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
}
