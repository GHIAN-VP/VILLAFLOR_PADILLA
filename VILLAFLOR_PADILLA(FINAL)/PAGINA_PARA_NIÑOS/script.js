// Datos de elementos químicos
const elementsData = {
    'H': {
        name: 'Hidrógeno',
        symbol: 'H',
        color: '#FF6B6B',
        funFact: '¡Es el elemento más ligero del universo! Las estrellas están hechas principalmente de hidrógeno.',
        image: '💧',
        uses: ['Agua', 'Combustible', 'Estrellas'],
        atomicNumber: 1,
        mass: '1.008'
    },
    'O': {
        name: 'Oxígeno',
        symbol: 'O',
        color: '#4ECDC4',
        funFact: '¡Sin oxígeno no podríamos vivir! Forma el 21% del aire que respiramos.',
        image: '💨',
        uses: ['Respirar', 'Agua', 'Fuego'],
        atomicNumber: 8,
        mass: '16.00'
    },
    'C': {
        name: 'Carbono',
        symbol: 'C',
        color: '#FFD166',
        funFact: '¡Estás hecho de carbono! Todos los seres vivos tienen carbono en su cuerpo.',
        image: '💎',
        uses: ['Seres vivos', 'Diamantes', 'Carbón'],
        atomicNumber: 6,
        mass: '12.01'
    },
    'Na': {
        name: 'Sodio',
        symbol: 'Na',
        color: '#118AB2',
        funFact: '¡El sodio hace que la sal sea salada! Pero cuidado, demasiado no es bueno.',
        image: '🧂',
        uses: ['Sal de mesa', 'Alimentos', 'Luces'],
        atomicNumber: 11,
        mass: '22.99'
    },
    'Au': {
        name: 'Oro',
        symbol: 'Au',
        color: '#FFD700',
        funFact: '¡El oro brilla para siempre! No se oxida ni se pone feo con el tiempo.',
        image: '🌟',
        uses: ['Joyas', 'Monedas', 'Electrónica'],
        atomicNumber: 79,
        mass: '196.97'
    }
};

// Reacciones químicas
const reactions = {
    'H-O': {
        result: '💧 AGUA',
        message: '¡Hidrógeno + Oxígeno = Agua! La fórmula es H₂O',
        color: '#4ECDC4',
        animation: 'bubble'
    },
    'H-C': {
        result: '🔥 METANO',
        message: '¡Hidrógeno + Carbono = Gas natural! CH₄',
        color: '#FFD166',
        animation: 'fire'
    },
    'O-C': {
        result: '💨 DIÓXIDO',
        message: '¡Oxígeno + Carbono = Dióxido de carbono! CO₂',
        color: '#A0A0A0',
        animation: 'smoke'
    },
    'H-Na': {
        result: '⚡ REACCIÓN',
        message: '¡Hidrógeno + Sodio = Reacción energética!',
        color: '#FF6B6B',
        animation: 'spark'
    },
    'H-H': {
        result: '💥 EXPLOSIÓN',
        message: '¡Dos hidrógenos = Gas hidrógeno! Muy inflamable',
        color: '#FF6B6B',
        animation: 'explosion'
    }
};

// Variables del laboratorio
let beakerElements = [];
let currentLevel = 0;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createBubbles();
    startWelcomeAnimation();
});

// Crear burbujas animadas
function createBubbles() {
    const bubblesContainer = document.querySelector('.bubbles');
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.cssText = `
            width: ${Math.random() * 40 + 15}px;
            height: ${Math.random() * 40 + 15}px;
            background: ${getRandomColor()};
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        bubblesContainer.appendChild(bubble);
    }
}

function getRandomColor() {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#7209B7', '#F72585', '#4361EE', '#06D6A0'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Animación de bienvenida
function startWelcomeAnimation() {
    const scientist = document.querySelector('.scientist-character');
    setInterval(() => {
        scientist.style.animation = 'none';
        setTimeout(() => {
            scientist.style.animation = 'wiggle 3s infinite';
        }, 10);
    }, 3000);
}

// Juegos rápidos
function startQuickGame(type) {
    switch(type) {
        case 'memory':
            showModal(`
                <h2 style="font-size: 2.5rem; color: var(--color4);">🎮 Memoria Química</h2>
                <p style="font-size: 1.4rem;">¡Encuentra las parejas de elementos!</p>
                <div style="text-align: center; margin: 2rem 0;">
                    <div style="font-size: 5rem;">🧠⚗️</div>
                </div>
                <button class="play-btn" onclick="startMemoryGame()" style="font-size: 1.4rem; padding: 15px 40px;">¡Comenzar!</button>
            `);
            break;
        case 'quiz':
            showModal(`
                <h2 style="font-size: 2.5rem; color: var(--color4);">❓ Quiz Químico</h2>
                <p style="font-size: 1.4rem;">¿Cuánto sabes de química?</p>
                <div style="text-align: center; margin: 2rem 0;">
                    <div style="font-size: 5rem;">🔬💡</div>
                </div>
                <button class="play-btn" onclick="startQuizGame()" style="font-size: 1.4rem; padding: 15px 40px;">¡Comenzar!</button>
            `);
            break;
        case 'mix':
            showModal(`
                <h2 style="font-size: 2.5rem; color: var(--color4);">🧪 Mezcla de Elementos</h2>
                <p style="font-size: 1.4rem;">¡Crea sustancias nuevas!</p>
                <div style="text-align: center; margin: 2rem 0;">
                    <div style="font-size: 5rem;">🌈✨</div>
                </div>
                <button class="play-btn" onclick="startElementMix()" style="font-size: 1.4rem; padding: 15px 40px;">¡Comenzar!</button>
            `);
            break;
    }
}

// Laboratorio virtual
function addToBeaker(element) {
    if (beakerElements.length < 2) {
        beakerElements.push(element);
        updateBeaker();
        checkReaction();
        
        // Efecto visual
        createParticleEffect(element);
    }
}

function updateBeaker() {
    const beakerLiquid = document.getElementById('beakerLiquid');
    currentLevel += 35;
    beakerLiquid.style.height = `${currentLevel}%`;
    
    // Cambiar color basado en los elementos
    if (beakerElements.length === 1) {
        beakerLiquid.style.background = elementsData[beakerElements[0]].color;
    } else if (beakerElements.length === 2) {
        const reaction = reactions[`${beakerElements[0]}-${beakerElements[1]}`] || 
                        reactions[`${beakerElements[1]}-${beakerElements[0]}`];
        if (reaction) {
            beakerLiquid.style.background = reaction.color;
        } else {
            beakerLiquid.style.background = mixColors(
                elementsData[beakerElements[0]].color,
                elementsData[beakerElements[1]].color
            );
        }
    }
}

function mixColors(color1, color2) {
    // Simplemente alternar entre colores para el efecto
    return Math.random() > 0.5 ? color1 : color2;
}

function checkReaction() {
    const resultDiv = document.getElementById('reactionResult');
    
    if (beakerElements.length === 2) {
        const reaction = reactions[`${beakerElements[0]}-${beakerElements[1]}`] || 
                        reactions[`${beakerElements[1]}-${beakerElements[0]}`];
        
        if (reaction) {
            resultDiv.innerHTML = `
                <h3 style="color: ${reaction.color}; font-size: 1.8rem;">${reaction.result}</h3>
                <p style="font-size: 1.4rem;">${reaction.message}</p>
                <div style="font-size: 4rem; margin: 1rem 0;">${getReactionEmoji(reaction.animation)}</div>
            `;
            createConfetti();
        } else {
            resultDiv.innerHTML = `
                <h3 style="color: var(--color6); font-size: 1.8rem;">🧪 Mezcla Interesante</h3>
                <p style="font-size: 1.4rem;">¡Has creado una nueva sustancia química!</p>
                <div style="font-size: 3rem; margin: 1rem 0;">✨🔬✨</div>
            `;
        }
    }
}

function getReactionEmoji(animation) {
    const emojis = {
        'bubble': '💧💧💧',
        'fire': '🔥🔥🔥',
        'smoke': '💨💨💨',
        'spark': '⚡⚡⚡',
        'explosion': '💥💥💥'
    };
    return emojis[animation] || '✨✨✨';
}

function clearBeaker() {
    beakerElements = [];
    currentLevel = 0;
    document.getElementById('beakerLiquid').style.height = '0%';
    document.getElementById('reactionResult').innerHTML = '<p style="font-size: 1.4rem;">¡Agrega elementos para ver la magia de la química!</p>';
}

// Mostrar información de elementos
function showElementInfo(element) {
    const elementData = elementsData[element];
    showModal(`
        <div style="text-align: center;">
            <div style="font-size: 6rem; margin-bottom: 1.5rem;">${elementData.image}</div>
            <h2 style="color: ${elementData.color}; font-size: 2.8rem;">${elementData.name}</h2>
            <div class="element-ball" style="background: ${elementData.color}; margin: 1.5rem auto; width: 100px; height: 100px; font-size: 2rem;">${elementData.symbol}</div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 2rem 0;">
                <div style="background: #f0f8ff; padding: 1rem; border-radius: 15px;">
                    <h4 style="color: var(--color4); font-size: 1.4rem;">Número Atómico</h4>
                    <p style="font-size: 1.8rem; font-weight: bold;">${elementData.atomicNumber}</p>
                </div>
                <div style="background: #f0f8ff; padding: 1rem; border-radius: 15px;">
                    <h4 style="color: var(--color4); font-size: 1.4rem;">Masa</h4>
                    <p style="font-size: 1.8rem; font-weight: bold;">${elementData.mass}</p>
                </div>
            </div>
            
            <p style="font-size: 1.5rem; margin: 1.5rem 0; background: #fff9c4; padding: 1.5rem; border-radius: 15px;">${elementData.funFact}</p>
            
            <div style="background: #e3f2fd; padding: 1.5rem; border-radius: 15px; margin: 1.5rem 0;">
                <h4 style="color: var(--color4); font-size: 1.5rem; margin-bottom: 1rem;">¿Dónde lo encontramos?</h4>
                <p style="font-size: 1.4rem;">${elementData.uses.join(' • ')}</p>
            </div>
            
            <button class="play-btn" onclick="closeModal()" style="font-size: 1.4rem; padding: 15px 40px;">¡Qué Interesante!</button>
        </div>
    `);
}

// Efecto de partículas
function createParticleEffect(element) {
    const elementData = elementsData[element];
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 15px;
            height: 15px;
            background: ${elementData.color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: particleFloat 1.5s ease-out forwards;
        `;
        
        // Posición aleatoria cerca del elemento clickeado
        const rect = event.target.getBoundingClientRect();
        particle.style.left = `${rect.left + Math.random() * 80}px`;
        particle.style.top = `${rect.top + Math.random() * 80}px`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}

// Efecto de confeti
function createConfetti() {
    const confettiCount = 40;
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD166', '#7209B7', '#F72585', '#4361EE'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 15px;
            height: 15px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            top: 0;
            left: ${Math.random() * 100}%;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            z-index: 1000;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Agregar animaciones al CSS
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes particleFloat {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, -100px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(additionalStyles);

// Modal functions
function showModal(content) {
    document.getElementById('modalContent').innerHTML = content;
    document.getElementById('elementModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('elementModal').style.display = 'none';
}

// Juegos (implementaciones básicas)
function startMemoryGame() {
    showModal(`
        <h2 style="font-size: 2.5rem; color: var(--color4);">🎮 Memoria Química</h2>
        <p style="font-size: 1.4rem;">¡Encontraste 0 de 6 parejas!</p>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin: 2rem 0;">
            ${Array(8).fill().map((_, i) => `
                <div style="width: 80px; height: 80px; background: var(--color${(i % 4) + 1}); 
                    border-radius: 15px; display: flex; align-items: center; justify-content: center; 
                    font-size: 2rem; color: white; cursor: pointer; margin: 0 auto;">?</div>
            `).join('')}
        </div>
        <button class="play-btn" onclick="closeModal()" style="font-size: 1.4rem; padding: 15px 40px;">¡Seguir Jugando!</button>
    `);
}

function startQuizGame() {
    showModal(`
        <h2 style="font-size: 2.5rem; color: var(--color4);">❓ Quiz Químico</h2>
        <p style="font-size: 1.5rem;">Pregunta 1: ¿Qué elemento respiramos?</p>
        <div style="display: grid; gap: 15px; margin: 2rem 0;">
            <button class="quiz-option" onclick="checkQuizAnswer(0)" style="font-size: 1.4rem; padding: 15px;">Oxígeno</button>
            <button class="quiz-option" onclick="checkQuizAnswer(1)" style="font-size: 1.4rem; padding: 15px;">Hidrógeno</button>
            <button class="quiz-option" onclick="checkQuizAnswer(2)" style="font-size: 1.4rem; padding: 15px;">Carbono</button>
            <button class="quiz-option" onclick="checkQuizAnswer(3)" style="font-size: 1.4rem; padding: 15px;">Oro</button>
        </div>
    `);
}

function startElementMix() {
    showModal(`
        <h2 style="font-size: 2.5rem; color: var(--color4);">🧪 Mezcla de Elementos</h2>
        <p style="font-size: 1.4rem;">¡Arrastra los elementos para mezclarlos!</p>
        <div style="display: flex; gap: 2rem; justify-content: center; margin: 2rem 0; flex-wrap: wrap;">
            <div style="width: 100px; height: 100px; background: #FF6B6B; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white;">H</div>
            <div style="width: 100px; height: 100px; background: #4ECDC4; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white;">O</div>
            <div style="width: 100px; height: 100px; background: #FFD166; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: white;">C</div>
        </div>
        <div style="width: 120px; height: 120px; background: purple; border-radius: 50%; margin: 2rem auto; display: flex; align-items: center; justify-content: center; font-size: 3rem; color: white;">💧</div>
        <button class="play-btn" onclick="closeModal()" style="font-size: 1.4rem; padding: 15px 40px;">¡Más Combinaciones!</button>
    `);
}

function checkQuizAnswer(answer) {
    if (answer === 0) {
        showModal(`
            <h2 style="font-size: 2.5rem; color: #06D6A0;">✅ ¡Correcto!</h2>
            <p style="font-size: 1.5rem;">¡El oxígeno es lo que respiramos! Muy bien pequeño científico.</p>
            <div style="font-size: 5rem; margin: 1.5rem 0;">🎉🌟</div>
            <button class="play-btn" onclick="closeModal()" style="font-size: 1.4rem; padding: 15px 40px;">Siguiente Pregunta</button>
        `);
        createConfetti();
    } else {
        showModal(`
            <h2 style="font-size: 2.5rem; color: var(--color1);">❌ Intenta otra vez</h2>
            <p style="font-size: 1.5rem;">¡Sigue aprendiendo! La ciencia es divertida.</p>
            <button class="play-btn" onclick="closeModal()" style="font-size: 1.4rem; padding: 15px 40px;">Volver a Intentar</button>
        `);
    }
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('elementModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Agregar estilos para los botones de quiz
const quizStyles = document.createElement('style');
quizStyles.textContent = `
    .quiz-option {
        background: var(--color2);
        color: white;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        transition: var(--transition);
        font-weight: bold;
    }
    
    .quiz-option:hover {
        background: var(--color4);
        transform: scale(1.05);
    }
`;
document.head.appendChild(quizStyles);

// elements-script.js
document.addEventListener('DOMContentLoaded', function() {
    createBubbles();
    loadPeriodicTable();
});

function loadPeriodicTable() {
    const table = document.getElementById('periodicTable');
    
    // Elementos básicos para la tabla periódica simplificada
    const elements = [
        { symbol: 'H', name: 'Hidrógeno', number: 1, type: 'No Metal', state: 'Gas', color: '#FF6B6B' },
        { symbol: 'He', name: 'Helio', number: 2, type: 'Gas Noble', state: 'Gas', color: '#4ECDC4' },
        { symbol: 'Li', name: 'Litio', number: 3, type: 'Metal', state: 'Sólido', color: '#FFD166' },
        { symbol: 'Be', name: 'Berilio', number: 4, type: 'Metal', state: 'Sólido', color: '#118AB2' },
        { symbol: 'B', name: 'Boro', number: 5, type: 'Metaloide', state: 'Sólido', color: '#073B4C' },
        { symbol: 'C', name: 'Carbono', number: 6, type: 'No Metal', state: 'Sólido', color: '#7209B7' },
        { symbol: 'N', name: 'Nitrógeno', number: 7, type: 'No Metal', state: 'Gas', color: '#F72585' },
        { symbol: 'O', name: 'Oxígeno', number: 8, type: 'No Metal', state: 'Gas', color: '#4361EE' },
        { symbol: 'F', name: 'Flúor', number: 9, type: 'No Metal', state: 'Gas', color: '#06D6A0' },
        { symbol: 'Ne', name: 'Neón', number: 10, type: 'Gas Noble', state: 'Gas', color: '#FF9E00' }
    ];

    let tableHTML = '<div class="periodic-grid">';
    
    elements.forEach(element => {
        tableHTML += `
            <div class="periodic-element" onclick="showElementDetail('${element.symbol}')" 
                 style="background: ${element.color}">
                <div class="element-number">${element.number}</div>
                <div class="element-symbol">${element.symbol}</div>
                <div class="element-name">${element.name}</div>
            </div>
        `;
    });
    
    tableHTML += '</div>';
    table.innerHTML = tableHTML;
}

function showElementDetail(symbol) {
    const element = getElementData(symbol);
    const infoCard = document.getElementById('elementInfo');
    
    document.getElementById('elementSymbolLarge').textContent = element.symbol;
    document.getElementById('elementSymbolLarge').style.background = element.color;
    document.getElementById('elementName').textContent = element.name;
    document.getElementById('elementNumber').textContent = element.number;
    document.getElementById('elementMass').textContent = element.mass;
    document.getElementById('elementState').textContent = element.state;
    document.getElementById('elementType').textContent = element.type;
    document.getElementById('elementFunFact').textContent = element.funFact;
    
    // Mostrar usos
    const usesGrid = document.getElementById('elementUses');
    usesGrid.innerHTML = element.uses.map(use => 
        `<div class="use-item">${use}</div>`
    ).join('');
    
    infoCard.style.display = 'block';
}

function closeElementInfo() {
    document.getElementById('elementInfo').style.display = 'none';
}

function filterElements(type) {
    // Implementar filtrado de elementos
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Aquí iría la lógica de filtrado
    alert(`Filtrando elementos por: ${type}`);
}

// Funciones de juegos
function startElementMemory() {
    alert('¡Iniciando Memoria de Elementos! Encuentra las parejas de símbolos y nombres.');
}

function startElementQuiz() {
    alert('¡Iniciando Quiz de Elementos! Adivina el elemento por sus características.');
}

function startElementSort() {
    alert('¡Iniciando Clasificación de Elementos! Sepáralos en las categorías correctas.');
}

// Datos de elementos (extendido)
function getElementData(symbol) {
    const elements = {
        'H': {
            name: 'Hidrógeno',
            symbol: 'H',
            number: 1,
            mass: '1.008',
            type: 'No Metal',
            state: 'Gas',
            color: '#FF6B6B',
            funFact: '¡Es el elemento más ligero del universo! Las estrellas están hechas principalmente de hidrógeno.',
            uses: ['Agua', 'Combustible', 'Estrellas']
        },
        'O': {
            name: 'Oxígeno',
            symbol: 'O',
            number: 8,
            mass: '16.00',
            type: 'No Metal',
            state: 'Gas',
            color: '#4ECDC4',
            funFact: '¡Sin oxígeno no podríamos vivir! Forma el 21% del aire que respiramos.',
            uses: ['Respirar', 'Agua', 'Fuego']
        }
        // ... más elementos
    };
    
    return elements[symbol] || {
        name: 'Elemento',
        symbol: symbol,
        number: 0,
        mass: '0.00',
        type: 'Desconocido',
        state: 'Desconocido',
        color: '#CCCCCC',
        funFact: '¡Este elemento es muy interesante!',
        uses: ['Varios usos']
    };
}