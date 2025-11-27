// games-script.js
document.addEventListener('DOMContentLoaded', function() {
    createBubbles();
    loadBestScores();
});

// Variables globales de juegos
let currentGame = null;
let gameState = {
    memory: { flippedCards: [], matchedPairs: 0, attempts: 0, startTime: null, timer: null },
    quiz: { score: 0, currentQuestion: 0, timer: null, timeLeft: 60 },
    sorting: { correct: 0, incorrect: 0, remaining: 8 },
    speed: { score: 0, found: 0, timer: null, timeLeft: 60, currentTarget: null }
};

let bestScores = {
    memory: 0,
    quiz: 0,
    sorting: 0,
    speed: 0
};

// Datos para los juegos
const gameData = {
    memory: [
        { symbol: 'H', name: 'Hidrógeno', color: '#FF6B6B' },
        { symbol: 'O', name: 'Oxígeno', color: '#4ECDC4' },
        { symbol: 'C', name: 'Carbono', color: '#FFD166' },
        { symbol: 'N', name: 'Nitrógeno', color: '#7209B7' },
        { symbol: 'Na', name: 'Sodio', color: '#118AB2' },
        { symbol: 'Cl', name: 'Cloro', color: '#4361EE' },
        { symbol: 'Fe', name: 'Hierro', color: '#06D6A0' },
        { symbol: 'Au', name: 'Oro', color: '#FF9E00' }
    ],
    
    quiz: [
        {
            question: "¿Qué elemento es esencial para la respiración?",
            options: ["Oxígeno", "Hidrógeno", "Carbono", "Nitrógeno"],
            answer: 0,
            explanation: "¡Correcto! El oxígeno es lo que respiramos."
        },
        {
            question: "¿Qué elemento forma parte del agua?",
            options: ["Sodio", "Oxígeno", "Cloro", "Hierro"],
            answer: 1,
            explanation: "¡Exacto! El agua es H₂O - dos hidrógenos y un oxígeno."
        },
        {
            question: "¿Cuál es el símbolo del oro?",
            options: ["Go", "Au", "Ag", "Or"],
            answer: 1,
            explanation: "¡Bien! Au viene del latín 'Aurum' que significa oro."
        },
        {
            question: "¿Qué gas usamos en los globos para que floten?",
            options: ["Oxígeno", "Helio", "Nitrógeno", "Hidrógeno"],
            answer: 1,
            explanation: "¡Sí! El helio es más ligero que el aire."
        },
        {
            question: "¿Qué elemento se encuentra en los diamantes?",
            options: ["Silicio", "Oxígeno", "Carbono", "Calcio"],
            answer: 2,
            explanation: "¡Correcto! Los diamantes son carbono puro."
        }
    ],
    
    sorting: {
        metals: [
            { symbol: 'Na', name: 'Sodio', color: '#118AB2' },
            { symbol: 'Fe', name: 'Hierro', color: '#06D6A0' },
            { symbol: 'Au', name: 'Oro', color: '#FF9E00' }
        ],
        nonmetals: [
            { symbol: 'H', name: 'Hidrógeno', color: '#FF6B6B' },
            { symbol: 'C', name: 'Carbono', color: '#FFD166' },
            { symbol: 'O', name: 'Oxígeno', color: '#4ECDC4' }
        ],
        nobleGases: [
            { symbol: 'He', name: 'Helio', color: '#7209B7' },
            { symbol: 'Ne', name: 'Neón', color: '#4361EE' }
        ]
    },
    
    speed: [
        { symbol: 'H', name: 'Hidrógeno', description: "El elemento más ligero", color: '#FF6B6B' },
        { symbol: 'O', name: 'Oxígeno', description: "Esencial para respirar", color: '#4ECDC4' },
        { symbol: 'C', name: 'Carbono', description: "En todos los seres vivos", color: '#FFD166' },
        { symbol: 'Na', name: 'Sodio', description: "En la sal de mesa", color: '#118AB2' },
        { symbol: 'Fe', name: 'Hierro', description: "En nuestra sangre", color: '#06D6A0' },
        { symbol: 'Au', name: 'Oro', description: "Metal precioso amarillo", color: '#FF9E00' },
        { symbol: 'He', name: 'Helio', description: "Para globos flotantes", color: '#7209B7' },
        { symbol: 'Cl', name: 'Cloro', description: "Para limpiar piscinas", color: '#4361EE' }
    ]
};

// Funciones principales de juego
function startGame(gameType) {
    currentGame = gameType;
    
    // Ocultar dashboard y mostrar juego seleccionado
    document.getElementById('gamesDashboard').style.display = 'none';
    document.querySelectorAll('.game-room').forEach(room => {
        room.classList.remove('game-active');
    });
    document.getElementById(gameType + 'Game').classList.add('game-active');
    
    // Inicializar juego específico
    switch(gameType) {
        case 'memory':
            initMemoryGame();
            break;
        case 'quiz':
            initQuizGame();
            break;
        case 'sorting':
            initSortingGame();
            break;
        case 'speed':
            initSpeedGame();
            break;
    }
    
    createConfetti();
}

function backToDashboard() {
    currentGame = null;
    
    // Detener todos los timers
    Object.values(gameState).forEach(state => {
        if (state.timer) {
            clearInterval(state.timer);
            state.timer = null;
        }
    });
    
    // Mostrar dashboard y ocultar juegos
    document.getElementById('gamesDashboard').style.display = 'block';
    document.querySelectorAll('.game-room').forEach(room => {
        room.classList.remove('game-active');
    });
}

// Juego de Memoria
function initMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    const completion = document.getElementById('memoryCompletion');
    
    // Resetear estado
    gameState.memory.flippedCards = [];
    gameState.memory.matchedPairs = 0;
    gameState.memory.attempts = 0;
    gameState.memory.startTime = Date.now();
    
    // Ocultar pantalla de completado
    completion.style.display = 'none';
    
    // Crear y mezclar cartas
    let cards = [];
    gameData.memory.forEach(element => {
        cards.push({ ...element, type: 'symbol' });
        cards.push({ ...element, type: 'name' });
    });
    
    // Mezclar cartas
    cards = shuffleArray(cards);
    
    // Generar HTML de las cartas
    grid.innerHTML = '';
    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'memory-card';
        cardElement.innerHTML = `
            <div class="front">?</div>
            <div class="back" style="background: ${card.color}">
                ${card.type === 'symbol' ? card.symbol : card.name}
            </div>
        `;
        cardElement.onclick = () => flipMemoryCard(cardElement, card);
        grid.appendChild(cardElement);
    });
    
    // Actualizar display
    updateMemoryDisplay();
    
    // Iniciar timer
    if (gameState.memory.timer) clearInterval(gameState.memory.timer);
    gameState.memory.timer = setInterval(updateMemoryTimer, 1000);
}

function flipMemoryCard(cardElement, card) {
    // No hacer nada si la carta ya está volteada o emparejada
    if (cardElement.classList.contains('flipped') || cardElement.classList.contains('matched')) {
        return;
    }
    
    // No permitir más de 2 cartas volteadas
    if (gameState.memory.flippedCards.length >= 2) {
        return;
    }
    
    // Voltear carta
    cardElement.classList.add('flipped');
    gameState.memory.flippedCards.push({ element: cardElement, card: card });
    
    // Verificar si hay pareja cuando hay 2 cartas volteadas
    if (gameState.memory.flippedCards.length === 2) {
        gameState.memory.attempts++;
        setTimeout(checkMemoryMatch, 500);
    }
    
    updateMemoryDisplay();
}

function checkMemoryMatch() {
    const [card1, card2] = gameState.memory.flippedCards;
    
    if (card1.card.symbol === card2.card.symbol) {
        // ¡Es una pareja!
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        gameState.memory.matchedPairs++;
        
        // Efecto especial
        createParticleEffect(card1.element);
        createParticleEffect(card2.element);
        
        // Verificar si el juego está completo
        if (gameState.memory.matchedPairs === gameData.memory.length) {
            completeMemoryGame();
        }
    } else {
        // No es pareja, voltear de nuevo
        setTimeout(() => {
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
        }, 1000);
    }
    
    gameState.memory.flippedCards = [];
    updateMemoryDisplay();
}

function completeMemoryGame() {
    clearInterval(gameState.memory.timer);
    
    const timeElapsed = Math.floor((Date.now() - gameState.memory.startTime) / 1000);
    const stats = `Encontraste ${gameState.memory.matchedPairs} pares en ${gameState.memory.attempts} intentos y ${timeElapsed} segundos`;
    
    document.getElementById('memoryStats').textContent = stats;
    document.getElementById('memoryCompletion').style.display = 'block';
    
    // Actualizar mejor puntuación
    const efficiency = gameState.memory.matchedPairs / gameState.memory.attempts;
    if (efficiency > bestScores.memory) {
        bestScores.memory = Math.round(efficiency * 100);
        document.getElementById('bestMemoryScore').textContent = bestScores.memory;
        saveBestScores();
    }
    
    createConfetti();
}

function updateMemoryDisplay() {
    document.getElementById('memoryPairs').textContent = gameState.memory.matchedPairs;
    document.getElementById('memoryAttempts').textContent = gameState.memory.attempts;
    
    const progress = (gameState.memory.matchedPairs / gameData.memory.length) * 100;
    document.getElementById('memoryProgress').style.width = progress + '%';
}

function updateMemoryTimer() {
    const timeElapsed = Math.floor((Date.now() - gameState.memory.startTime) / 1000);
    document.getElementById('memoryTime').textContent = timeElapsed + 's';
}

// Juego de Quiz
function initQuizGame() {
    const completion = document.getElementById('quizCompletion');
    
    // Resetear estado
    gameState.quiz.score = 0;
    gameState.quiz.currentQuestion = 0;
    gameState.quiz.timeLeft = 60;
    
    // Ocultar pantalla de completado
    completion.style.display = 'none';
    
    // Mostrar primera pregunta
    showNextQuestion();
    
    // Actualizar display
    updateQuizDisplay();
}

function showNextQuestion() {
    if (gameState.quiz.currentQuestion >= gameData.quiz.length) {
        completeQuizGame();
        return;
    }
    
    const questionData = gameData.quiz[gameState.quiz.currentQuestion];
    const optionsDiv = document.getElementById('quizOptions');
    const feedbackDiv = document.getElementById('quizFeedback');
    
    // Limpiar feedback
    feedbackDiv.textContent = '';
    feedbackDiv.className = 'quiz-feedback';
    
    // Mostrar pregunta
    document.getElementById('quizQuestion').textContent = questionData.question;
    
    // Generar opciones
    optionsDiv.innerHTML = '';
    questionData.options.forEach((option, index) => {
        const optionElement = document.createElement('button');
        optionElement.className = 'quiz-option';
        optionElement.textContent = option;
        optionElement.onclick = () => checkQuizAnswer(index);
        optionsDiv.appendChild(optionElement);
    });
    
    // Actualizar progreso
    const progress = (gameState.quiz.currentQuestion / gameData.quiz.length) * 100;
    document.getElementById('quizProgress').style.width = progress + '%';
    
    updateQuizDisplay();
}

function checkQuizAnswer(selectedIndex) {
    const questionData = gameData.quiz[gameState.quiz.currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    const feedbackDiv = document.getElementById('quizFeedback');
    
    // Deshabilitar todos los botones
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    if (selectedIndex === questionData.answer) {
        // Respuesta correcta
        options[selectedIndex].classList.add('correct');
        feedbackDiv.textContent = '¡Correcto! ' + questionData.explanation;
        feedbackDiv.className = 'quiz-feedback correct';
        gameState.quiz.score += 10;
        
        // Efecto especial
        createParticleEffect(options[selectedIndex]);
    } else {
        // Respuesta incorrecta
        options[selectedIndex].classList.add('incorrect');
        options[questionData.answer].classList.add('correct');
        feedbackDiv.textContent = 'Incorrecto. ' + questionData.explanation;
        feedbackDiv.className = 'quiz-feedback incorrect';
    }
    
    // Siguiente pregunta después de un delay
    setTimeout(() => {
        gameState.quiz.currentQuestion++;
        showNextQuestion();
    }, 2000);
    
    updateQuizDisplay();
}

function completeQuizGame() {
    const completion = document.getElementById('quizCompletion');
    const message = document.getElementById('quizCompletionMessage');
    const stats = document.getElementById('quizStats');
    
    if (gameState.quiz.score >= 40) {
        message.textContent = '¡Excelente! Eres un genio de la química';
        message.style.color = '#06D6A0';
    } else if (gameState.quiz.score >= 20) {
        message.textContent = '¡Buen trabajo! Sigue aprendiendo';
        message.style.color = '#FFD166';
    } else {
        message.textContent = '¡Sigue practicando! La práctica hace al maestro';
        message.style.color = '#FF6B6B';
    }
    
    stats.textContent = `Puntuación final: ${gameState.quiz.score} puntos`;
    completion.style.display = 'block';
    
    // Actualizar mejor puntuación
    if (gameState.quiz.score > bestScores.quiz) {
        bestScores.quiz = gameState.quiz.score;
        document.getElementById('bestQuizScore').textContent = bestScores.quiz;
        saveBestScores();
    }
    
    createConfetti();
}

function updateQuizDisplay() {
    document.getElementById('quizScore').textContent = gameState.quiz.score;
    document.getElementById('questionNumber').textContent = (gameState.quiz.currentQuestion + 1) + '/' + gameData.quiz.length;
}

// Juego de Clasificación
function initSortingGame() {
    const elementsContainer = document.getElementById('elementsToSort');
    const completion = document.getElementById('sortingCompletion');
    
    // Resetear estado
    gameState.sorting.correct = 0;
    gameState.sorting.incorrect = 0;
    gameState.sorting.remaining = 8;
    
    // Ocultar pantalla de completado
    completion.style.display = 'none';
    
    // Limpiar categorías
    document.querySelectorAll('.category-dropzone').forEach(zone => {
        zone.innerHTML = '';
    });
    
    // Crear elementos para clasificar
    elementsContainer.innerHTML = '';
    const allElements = [
        ...gameData.sorting.metals,
        ...gameData.sorting.nonmetals,
        ...gameData.sorting.nobleGases
    ];
    
    shuffleArray(allElements).forEach(element => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'sort-element';
        elementDiv.style.background = element.color;
        elementDiv.textContent = element.symbol;
        elementDiv.draggable = true;
        elementDiv.dataset.symbol = element.symbol;
        elementDiv.dataset.category = getElementCategory(element.symbol);
        
        elementDiv.addEventListener('dragstart', dragElement);
        elementDiv.addEventListener('click', () => showElementInfo(element, elementDiv));
        
        elementsContainer.appendChild(elementDiv);
    });
    
    updateSortingDisplay();
}

function getElementCategory(symbol) {
    if (gameData.sorting.metals.find(e => e.symbol === symbol)) return 'metals';
    if (gameData.sorting.nonmetals.find(e => e.symbol === symbol)) return 'nonmetals';
    if (gameData.sorting.nobleGases.find(e => e.symbol === symbol)) return 'nobleGases';
    return 'unknown';
}

function allowDrop(event) {
    event.preventDefault();
    event.currentTarget.parentElement.classList.add('active');
}

function dragElement(event) {
    event.dataTransfer.setData("text", event.target.dataset.symbol);
}

function dropElement(event) {
    event.preventDefault();
    const symbol = event.dataTransfer.getData("text");
    const element = document.querySelector(`[data-symbol="${symbol}"]`);
    const category = event.currentTarget.parentElement.id.replace('Category', '');
    
    if (element) {
        // Verificar si la clasificación es correcta
        const correctCategory = element.dataset.category;
        const isCorrect = category === correctCategory;
        
        if (isCorrect) {
            element.classList.add('correct');
            gameState.sorting.correct++;
            createParticleEffect(element);
        } else {
            element.classList.add('incorrect');
            gameState.sorting.incorrect++;
            
            // Regresar el elemento después de un tiempo
            setTimeout(() => {
                element.classList.remove('incorrect');
                document.getElementById('elementsToSort').appendChild(element);
            }, 1000);
        }
        
        // Mover elemento a la categoría
        event.currentTarget.appendChild(element);
        gameState.sorting.remaining--;
        
        // Verificar si el juego está completo
        if (gameState.sorting.remaining === 0) {
            setTimeout(completeSortingGame, 500);
        }
        
        updateSortingDisplay();
    }
    
    event.currentTarget.parentElement.classList.remove('active');
}

function checkSorting() {
    const elements = document.querySelectorAll('.sort-element');
    let allCorrect = true;
    
    elements.forEach(element => {
        const currentCategory = element.parentElement.parentElement.id.replace('Category', '');
        const correctCategory = element.dataset.category;
        const isCorrect = currentCategory === correctCategory;
        
        if (isCorrect) {
            element.classList.add('correct');
        } else {
            element.classList.add('incorrect');
            allCorrect = false;
        }
    });
    
    if (allCorrect) {
        completeSortingGame();
    }
}

function completeSortingGame() {
    const completion = document.getElementById('sortingCompletion');
    const stats = document.getElementById('sortingStats');
    
    stats.textContent = `Correctos: ${gameState.sorting.correct} | Incorrectos: ${gameState.sorting.incorrect}`;
    completion.style.display = 'block';
    
    // Actualizar mejor puntuación
    const accuracy = (gameState.sorting.correct / (gameState.sorting.correct + gameState.sorting.incorrect)) * 100;
    if (accuracy > bestScores.sorting) {
        bestScores.sorting = Math.round(accuracy);
        document.getElementById('bestSortingScore').textContent = bestScores.sorting;
        saveBestScores();
    }
    
    createConfetti();
}

function updateSortingDisplay() {
    document.getElementById('sortCorrect').textContent = gameState.sorting.correct;
    document.getElementById('sortIncorrect').textContent = gameState.sorting.incorrect;
    document.getElementById('sortRemaining').textContent = gameState.sorting.remaining;
    
    const progress = ((8 - gameState.sorting.remaining) / 8) * 100;
    document.getElementById('sortingProgress').style.width = progress + '%';
}

// Juego de Velocidad
function initSpeedGame() {
    const instructions = document.getElementById('speedInstructions');
    const grid = document.getElementById('speedElementsGrid');
    const completion = document.getElementById('speedCompletion');
    
    // Resetear estado
    gameState.speed.score = 0;
    gameState.speed.found = 0;
    gameState.speed.timeLeft = 60;
    
    // Mostrar instrucciones
    instructions.style.display = 'block';
    grid.style.display = 'none';
    completion.style.display = 'none';
    
    updateSpeedDisplay();
}

function startSpeedRound() {
    const instructions = document.getElementById('speedInstructions');
    const grid = document.getElementById('speedElementsGrid');
    
    // Ocultar instrucciones y mostrar juego
    instructions.style.display = 'none';
    grid.style.display = 'grid';
    
    // Seleccionar elemento objetivo
    const randomElement = gameData.speed[Math.floor(Math.random() * gameData.speed.length)];
    gameState.speed.currentTarget = randomElement;
    
    document.getElementById('targetElement').textContent = randomElement.description;
    
    // Crear grid de elementos
    grid.innerHTML = '';
    const elements = shuffleArray([...gameData.speed]);
    
    elements.forEach(element => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'sort-element';
        elementDiv.style.background = element.color;
        elementDiv.textContent = element.symbol;
        elementDiv.onclick = () => checkSpeedAnswer(element, elementDiv);
        grid.appendChild(elementDiv);
    });
    
    // Iniciar timer
    if (gameState.speed.timer) clearInterval(gameState.speed.timer);
    gameState.speed.timer = setInterval(updateSpeedTimer, 1000);
}

function checkSpeedAnswer(element, elementDiv) {
    if (element.symbol === gameState.speed.currentTarget.symbol) {
        // Respuesta correcta
        gameState.speed.score += 10;
        gameState.speed.found++;
        elementDiv.classList.add('correct');
        createParticleEffect(elementDiv);
        
        // Nueva ronda después de un delay
        setTimeout(startSpeedRound, 1000);
    } else {
        // Respuesta incorrecta
        elementDiv.classList.add('incorrect');
        gameState.speed.score = Math.max(0, gameState.speed.score - 5);
    }
    
    updateSpeedDisplay();
}

function updateSpeedTimer() {
    gameState.speed.timeLeft--;
    document.getElementById('speedTimer').textContent = gameState.speed.timeLeft;
    document.getElementById('speedProgress').style.width = (gameState.speed.timeLeft / 60) * 100 + '%';
    
    if (gameState.speed.timeLeft <= 0) {
        completeSpeedGame();
    }
}

function completeSpeedGame() {
    clearInterval(gameState.speed.timer);
    
    const completion = document.getElementById('speedCompletion');
    const message = document.getElementById('speedCompletionMessage');
    const stats = document.getElementById('speedStats');
    
    if (gameState.speed.score >= 50) {
        message.textContent = '¡Increíble! Eres muy rápido';
    } else if (gameState.speed.score >= 30) {
        message.textContent = '¡Buen trabajo! Excelente velocidad';
    } else {
        message.textContent = '¡Sigue practicando! La velocidad mejora con el tiempo';
    }
    
    stats.textContent = `Puntos: ${gameState.speed.score} | Elementos encontrados: ${gameState.speed.found}`;
    completion.style.display = 'block';
    
    // Actualizar mejor puntuación
    if (gameState.speed.score > bestScores.speed) {
        bestScores.speed = gameState.speed.score;
        document.getElementById('bestSpeedScore').textContent = bestScores.speed;
        saveBestScores();
    }
    
    createConfetti();
}

function updateSpeedDisplay() {
    document.getElementById('speedScore').textContent = gameState.speed.score;
    document.getElementById('speedFound').textContent = gameState.speed.found;
}

// Funciones auxiliares
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

function showElementInfo(element, elementDiv) {
    const popup = document.getElementById('elementInfoPopup');
    const rect = elementDiv.getBoundingClientRect();
    
    popup.innerHTML = `
        <h4>${element.name} (${element.symbol})</h4>
        <p><strong>Categoría:</strong> ${getCategoryName(getElementCategory(element.symbol))}</p>
        <p><strong>Color:</strong> <span style="color: ${element.color}">■</span></p>
    `;
    
    popup.style.left = (rect.left + window.scrollX) + 'px';
    popup.style.top = (rect.bottom + window.scrollY + 10) + 'px';
    popup.style.display = 'block';
    
    setTimeout(() => {
        popup.style.display = 'none';
    }, 3000);
}

function showGameHelp(gameType) {
    const messages = {
        memory: "🎮 MEMORIA: Encuentra las parejas de símbolos y nombres de elementos. ¡Menos intentos = mejor puntuación!",
        quiz: "❓ QUIZ: Responde preguntas sobre química. ¡Cada respuesta correcta vale 10 puntos!",
        sorting: "📦 CLASIFICACIÓN: Arrastra elementos a sus categorías correctas. ¡Verifica cuando termines!",
        speed: "⚡ VELOCIDAD: Encuentra elementos rápidamente. ¡Cada acierto suma puntos!"
    };
    
    alert(messages[gameType]);
}

// Sistema de puntuaciones
function loadBestScores() {
    const saved = localStorage.getItem('chemistryGamesBestScores');
    if (saved) {
        bestScores = JSON.parse(saved);
        document.getElementById('bestMemoryScore').textContent = bestScores.memory;
        document.getElementById('bestQuizScore').textContent = bestScores.quiz;
        document.getElementById('bestSortingScore').textContent = bestScores.sorting;
        document.getElementById('bestSpeedScore').textContent = bestScores.speed;
    }
}

function saveBestScores() {
    localStorage.setItem('chemistryGamesBestScores', JSON.stringify(bestScores));
}

// Cerrar popup al hacer clic fuera
window.addEventListener('click', function(event) {
    const popup = document.getElementById('elementInfoPopup');
    if (event.target !== popup && !popup.contains(event.target)) {
        popup.style.display = 'none';
    }
});