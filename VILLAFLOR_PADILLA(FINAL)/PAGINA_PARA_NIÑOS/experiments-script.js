// experiments-script.js
document.addEventListener('DOMContentLoaded', function() {
    createBubbles();
    initializeExperiments();
});

let selectedElements = [];
let currentReaction = null;

function initializeExperiments() {
    // Inicializar el laboratorio
    console.log("Laboratorio de experimentos listo!");
}

function selectElement(element) {
    if (selectedElements.length < 2) {
        selectedElements.push(element);
        showElementInReactionArea(element);
        
        if (selectedElements.length === 2) {
            setTimeout(mixElements, 1000);
        }
    }
}

function showElementInReactionArea(element) {
    const area = document.getElementById('reactionArea');
    const elementDiv = document.createElement('div');
    elementDiv.className = 'reaction-element';
    elementDiv.textContent = element;
    elementDiv.style.background = getElementColor(element);
    
    // Posicionar elementos
    if (selectedElements.length === 1) {
        elementDiv.style.left = '30%';
        elementDiv.style.top = '50%';
    } else {
        elementDiv.style.left = '70%';
        elementDiv.style.top = '50%';
    }
    
    area.appendChild(elementDiv);
    
    // Animación de entrada
    setTimeout(() => {
        elementDiv.style.transform = 'scale(1.2)';
        setTimeout(() => {
            elementDiv.style.transform = 'scale(1)';
        }, 200);
    }, 100);
}

function mixElements() {
    const [elem1, elem2] = selectedElements;
    const reactionMessage = document.getElementById('reactionMessage');
    const area = document.getElementById('reactionArea');
    const resultDiv = document.getElementById('experimentResult');
    
    // Ocultar mensaje y mostrar resultado
    reactionMessage.style.display = 'none';
    resultDiv.style.display = 'block';
    
    // Limpiar elementos anteriores
    area.innerHTML = '';
    
    // Determinar la reacción
    const reaction = getReaction(elem1, elem2);
    
    // Mostrar resultado de la mezcla
    const resultElement = document.createElement('div');
    resultElement.className = 'reaction-element';
    resultElement.textContent = reaction.symbol;
    resultElement.style.background = reaction.color;
    resultElement.style.left = '50%';
    resultElement.style.top = '50%';
    resultElement.style.transform = 'translate(-50%, -50%) scale(0)';
    resultElement.style.fontSize = '3rem';
    
    area.appendChild(resultElement);
    
    // Animación de resultado
    setTimeout(() => {
        resultElement.style.transform = 'translate(-50%, -50%) scale(1.5)';
        setTimeout(() => {
            resultElement.style.transform = 'translate(-50%, -50%) scale(1.2)';
        }, 300);
    }, 500);
    
    // Actualizar información del resultado
    document.getElementById('resultIcon').textContent = reaction.icon;
    document.getElementById('resultTitle').textContent = reaction.name;
    document.getElementById('resultDescription').textContent = reaction.description;
    
    // Efectos especiales
    if (reaction.effect === 'bubbles') {
        createBubblesEffect(area);
    } else if (reaction.effect === 'sparks') {
        createSparksEffect(area);
    }
    
    createConfetti();
}

function getReaction(elem1, elem2) {
    const reactions = {
        'H-O': {
            name: '💧 AGUA',
            symbol: 'H₂O',
            description: '¡Hidrógeno + Oxígeno = Agua! La molécula más importante para la vida.',
            color: '#4ECDC4',
            icon: '💧',
            effect: 'bubbles'
        },
        'O-C': {
            name: '💨 DIÓXIDO DE CARBONO',
            symbol: 'CO₂',
            description: '¡Oxígeno + Carbono = Dióxido de carbono! Lo que exhalamos al respirar.',
            color: '#A0A0A0',
            icon: '💨',
            effect: 'smoke'
        },
        'Na-Cl': {
            name: '🧂 SAL DE MESA',
            symbol: 'NaCl',
            description: '¡Sodio + Cloro = Sal de mesa! La usamos para cocinar.',
            color: '#FFFFFF',
            icon: '🧂',
            effect: 'sparks'
        },
        'H-C': {
            name: '🔥 METANO',
            symbol: 'CH₄',
            description: '¡Hidrógeno + Carbono = Gas natural! Se usa como combustible.',
            color: '#FFD166',
            icon: '🔥',
            effect: 'fire'
        }
    };
    
    const reactionKey = `${elem1}-${elem2}`;
    const reverseKey = `${elem2}-${elem1}`;
    
    return reactions[reactionKey] || reactions[reverseKey] || {
        name: '🧪 NUEVA SUSTANCIA',
        symbol: '?',
        description: '¡Has creado una sustancia nueva! Los elementos se combinaron de forma única.',
        color: '#7209B7',
        icon: '✨',
        effect: 'default'
    };
}

function getElementColor(element) {
    const colors = {
        'H': '#FF6B6B',
        'O': '#4ECDC4',
        'C': '#FFD166',
        'Na': '#118AB2',
        'Cl': '#4361EE'
    };
    return colors[element] || '#CCCCCC';
}

function clearReaction() {
    selectedElements = [];
    const area = document.getElementById('reactionArea');
    const message = document.getElementById('reactionMessage');
    const resultDiv = document.getElementById('experimentResult');
    
    area.innerHTML = '';
    message.style.display = 'block';
    resultDiv.style.display = 'none';
    message.textContent = '¡Haz clic en dos elementos para mezclarlos!';
}

// Experimento de cambios de estado
function changeTemperature(temp) {
    const molecule = document.getElementById('waterMolecule');
    const stateInfo = document.getElementById('stateInfo');
    const explanation = document.getElementById('explanationText');
    
    // Actualizar botones activos
    document.querySelectorAll('.temp-btn').forEach(btn => {
        btn.style.background = 'linear-gradient(135deg, var(--color2), var(--color4))';
    });
    event.target.style.background = 'linear-gradient(135deg, var(--color1), var(--color7))';
    
    switch(temp) {
        case 'cold':
            molecule.innerHTML = '🧊 H₂O 🧊';
            molecule.style.color = '#4ECDC4';
            molecule.style.animation = 'shake 0.5s ease-in-out';
            stateInfo.textContent = 'Estado: Sólido 🧊 (Hielo) - Las moléculas están quietas';
            explanation.textContent = 'A -50°C, el agua se congela y se convierte en hielo. Las moléculas se mueven muy lentamente y se organizan en una estructura rígida y ordenada. ¡Por eso el hielo es duro!';
            break;
        case 'normal':
            molecule.innerHTML = '💧 H₂O 💧';
            molecule.style.color = '#118AB2';
            molecule.style.animation = 'float 3s ease-in-out infinite';
            stateInfo.textContent = 'Estado: Líquido 💧 (Agua) - Las moléculas fluyen';
            explanation.textContent = 'A temperatura ambiente, el agua está en estado líquido. Las moléculas pueden moverse libremente pero se mantienen unidas. ¡Por eso el agua puede tomar la forma de su contenedor!';
            break;
        case 'hot':
            molecule.innerHTML = '💨 H₂O 💨';
            molecule.style.color = '#FF6B6B';
            molecule.style.animation = 'rise 2s ease-in-out infinite';
            stateInfo.textContent = 'Estado: Gaseoso 💨 (Vapor) - Las moléculas vuelan libres';
            explanation.textContent = 'A 100°C, el agua hierve y se convierte en vapor. Las moléculas se mueven muy rápido y se separan unas de otras. ¡Por eso el vapor es invisible pero podemos sentirlo!';
            break;
    }
    
    // Reset animation
    setTimeout(() => {
        molecule.style.animation = '';
    }, 500);
}

// Experimento ácido-base
function addAcid() {
    const area = document.getElementById('acidBaseArea');
    area.style.background = 'linear-gradient(135deg, #ff4444, #ff8888)';
    document.getElementById('acidBaseMessage').textContent = 'Ácido agregado - ¡Es rojo!';
    createBubblesEffect(area);
}

function addBase() {
    const area = document.getElementById('acidBaseArea');
    const currentBg = area.style.background;
    
    if (currentBg.includes('ff4444')) {
        // Si ya hay ácido, hacer reacción
        area.style.background = 'linear-gradient(135deg, #44ff44, #88ff88)';
        document.getElementById('acidBaseMessage').textContent = '¡Reacción! Ácido + Base = Agua y Sal + Burbujas!';
        createIntenseBubblesEffect(area);
        createConfetti();
    } else {
        area.style.background = 'linear-gradient(135deg, #4444ff, #8888ff)';
        document.getElementById('acidBaseMessage').textContent = 'Base agregada - ¡Es azul!';
    }
}

function addIndicator() {
    const area = document.getElementById('acidBaseArea');
    area.style.background = 'linear-gradient(135deg, #ff44ff, #ff88ff)';
    document.getElementById('acidBaseMessage').textContent = 'Indicador agregado - ¡Cambia de color!';
}

// Efectos especiales
function createBubblesEffect(container) {
    for (let i = 0; i < 10; i++) {
        const bubble = document.createElement('div');
        bubble.style.cssText = `
            position: absolute;
            width: ${Math.random() * 20 + 10}px;
            height: ${Math.random() * 20 + 10}px;
            background: rgba(255,255,255,0.8);
            border-radius: 50%;
            bottom: 0;
            left: ${Math.random() * 100}%;
            animation: bubbleRise ${Math.random() * 2 + 1}s ease-in forwards;
        `;
        container.appendChild(bubble);
        
        setTimeout(() => bubble.remove(), 2000);
    }
}

function createIntenseBubblesEffect(container) {
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.style.cssText = `
            position: absolute;
            width: ${Math.random() * 30 + 15}px;
            height: ${Math.random() * 30 + 15}px;
            background: rgba(255,255,255,0.9);
            border-radius: 50%;
            bottom: 0;
            left: ${Math.random() * 100}%;
            animation: bubbleRise ${Math.random() * 1 + 0.5}s ease-in forwards;
        `;
        container.appendChild(bubble);
        
        setTimeout(() => bubble.remove(), 1500);
    }
}

function createSparksEffect(container) {
    for (let i = 0; i < 15; i++) {
        const spark = document.createElement('div');
        spark.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #FFD166;
            border-radius: 50%;
            top: 50%;
            left: 50%;
            animation: sparkExplode ${Math.random() * 0.5 + 0.3}s ease-out forwards;
        `;
        container.appendChild(spark);
        
        setTimeout(() => spark.remove(), 500);
    }
}

// Otros experimentos
function startPHExperiment() {
    alert('¡Iniciando Experimento de pH!\n\nEn este experimento virtual, podrás:\n• Probar diferentes sustancias\n• Ver cómo cambian de color\n• Aprender sobre acidez y basicidad\n\n¡Próximamente disponible!');
}

function startCrystalExperiment() {
    alert('¡Iniciando Experimento de Cristales!\n\nObserva cómo:\n• Se forman cristales de sal\n• Crecen lentamente\n• Crean formas geométricas\n\n¡Próximamente disponible!');
}

function startReactionExperiment() {
    alert('¡Iniciando Experimento de Combustión!\n\nAprenderás sobre:\n• Cómo el oxígeno ayuda a quemar\n• Reacciones de combustión\n• Seguridad con el fuego\n\n¡Próximamente disponible!');
}

// Agregar animaciones CSS
const experimentStyles = document.createElement('style');
experimentStyles.textContent = `
    @keyframes bubbleRise {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) scale(0.5);
            opacity: 0;
        }
    }
    
    @keyframes sparkExplode {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes rise {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(experimentStyles);