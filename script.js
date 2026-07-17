// Lista de imágenes con rutas relativas
const symbols = [
    'Img/fearface.png',  // Ruta relativa para "fearface"
    'Img/happyface.png', // Ruta relativa para "happyface"
    'Img/mmmface.png'    // Ruta relativa para "mmmface"
];

// Reproductores de audio
const ruletaSound = document.getElementById('ruletaSound');
const winnerSound = document.getElementById('winnerSound');
const loserSound = document.getElementById('loserSound');

// Contador de tiros y control de segmentos
let spinCount = 0;
let guaranteedWinInSegment = false; // Indica si ya se aseguró una victoria en el segmento actual

const spinReels = () => {
    const reels = document.querySelectorAll('.reel');
    let startTime = Date.now();
    let duration = 7000; // 7 seconds

    // Reproducir sonido de la ruleta
    ruletaSound.currentTime = 0; // Reinicia el audio
    ruletaSound.play();

    reels.forEach(reel => {
        reel.innerHTML = ''; // Clear the reel to avoid overlapping symbols

        // Add spinning symbols
        for (let i = 0; i < 10; i++) {
            const symbol = document.createElement('img');
            symbol.src = symbols[Math.floor(Math.random() * symbols.length)];
            symbol.style.animationDuration = '0.5s';
            symbol.style.position = 'absolute';
            symbol.style.transform = `translateY(${i * 100}px)`; // Spread them evenly
            reel.appendChild(symbol);
        }
    });

    const animateReels = setInterval(() => {
        let elapsedTime = Date.now() - startTime;

        reels.forEach(reel => {
            reel.innerHTML = ''; // Clear the reel during spinning
            for (let i = 0; i < 10; i++) {
                const symbol = document.createElement('img');
                symbol.src = symbols[Math.floor(Math.random() * symbols.length)];
                symbol.style.transform = `translateY(${i * 100}px)`; // Spread symbols during animation
                reel.appendChild(symbol);
            }
        });

        if (elapsedTime >= duration) {
            clearInterval(animateReels);
            stopReels(reels);
        }
    }, 100);
};

const stopReels = (reels) => {
    const results = []; // Almacena los resultados finales

    reels.forEach(reel => {
        reel.innerHTML = ''; // Clear the reel

        const finalSymbol = document.createElement('img');
        finalSymbol.src = symbols[Math.floor(Math.random() * symbols.length)];
        finalSymbol.style.width = '70px'; // Same size as during animation
        finalSymbol.style.height = '70px'; // Same size as during animation
        finalSymbol.style.animation = 'none'; // Stop animation
        finalSymbol.style.transform = 'translateY(10px)'; // Align final position 10px lower
        reel.appendChild(finalSymbol);

        // Agrega el resultado al array
        results.push(finalSymbol.src);
    });

    // Detener sonido de la ruleta y evaluar resultado
    setTimeout(() => {
        ruletaSound.pause(); // Detiene el audio de la ruleta
        evaluateResults(results);
    }, 100); // 100 ms de retraso
};

// Evaluar si se gana o se pierde
const evaluateResults = (results) => {
    const names = results.map(result => result.split('/').pop());
    let isWinner;

    // Lógica de segmentación para garantizar un ganador cada 5 tiros
    spinCount++;
    if (!guaranteedWinInSegment && spinCount === 5) {
        // Forzar una victoria si no hubo ganador en los primeros 4 tiros
        isWinner = true;
        guaranteedWinInSegment = true;
        results[0] = results[1] = results[2] = symbols[Math.floor(Math.random() * symbols.length)];
    } else {
        // Aleatoriedad estándar con posibilidad de ganar o perder
        isWinner = names[0] === names[1] && names[1] === names[2];
    }

    if (isWinner) {
        // Reproducir sonido de victoria
        winnerSound.currentTime = 0;
        winnerSound.play();
        alert('🎉 ¡GANASTE! 🎉');
        // Reiniciar el segmento inmediatamente
        spinCount = 0; // Reinicia el contador
        guaranteedWinInSegment = false; // Reinicia el estado del segmento
    } else {
        // Reproducir sonido de derrota
        loserSound.currentTime = 0;
        loserSound.play();
        alert('😞 ¡PERDISTE! Los íconos no coinciden.');
    }

    // Reinicia el segmento al llegar al quinto tiro si aún no hay un ganador
    if (spinCount === 5) {
        spinCount = 0; // Reinicia el contador
        guaranteedWinInSegment = false; // Reinicia el estado del segmento
    }
};

// Add event listener to the spin button
document.getElementById('spinButton').addEventListener('click', spinReels);
