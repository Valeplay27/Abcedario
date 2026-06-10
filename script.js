const letrasDescubiertas = new Set();

function filtrar(tipo, boton) {
    const tarjetas = document.querySelectorAll('.card');
    const botones = document.querySelectorAll('.filters button');

    botones.forEach(b => b.classList.toggle('active', b === boton));

    tarjetas.forEach(tarjeta => {
        if (tipo === 'todas') {
            tarjeta.style.display = 'block';
        } else if (tipo === 'vocales') {
            const esVocal = tarjeta.getAttribute('data-tipo') === 'vocal';
            tarjeta.style.display = esVocal ? 'block' : 'none';
        }
    });
}

function voltear(tarjeta) {
    const esVolteada = tarjeta.classList.toggle('volteada');
    const letra = tarjeta.querySelector('.card-frente h1').innerText.trim();

    if (esVolteada) {
        letrasDescubiertas.add(letra);
    }

    const contadorElemento = document.getElementById('contador');
    if (contadorElemento) {
        contadorElemento.innerText = letrasDescubiertas.size;
    }
}