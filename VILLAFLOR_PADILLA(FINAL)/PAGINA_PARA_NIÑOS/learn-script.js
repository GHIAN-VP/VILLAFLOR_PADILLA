// Funciones para la página de aprendizaje
function watchVideo(videoType) {
    const videoTitles = {
        'elementos': 'Los Elementos Químicos',
        'experimentos': 'Experimentos Seguros en Casa',
        'tabla': 'Aprendiendo la Tabla Periódica'
    };
    
    alert(`Reproduciendo video: "${videoTitles[videoType]}"\n\nEn una versión completa, aquí se mostraría un video educativo.`);
}

function downloadResource(resourceType) {
    const resources = {
        'tabla-periodica': 'Tabla Periódica para Imprimir',
        'experimentos-casa': 'Guía de Experimentos Seguros',
        'flashcards': 'Flashcards de Elementos Químicos',
        'certificado': 'Certificado de Químico Junior'
    };
    
    alert(`Descargando: "${resources[resourceType]}.pdf"\n\nEn una versión completa, se descargaría el archivo PDF.`);
    
    // Simular descarga exitosa
    setTimeout(() => {
        createConfetti(window.innerWidth / 2, window.innerHeight / 2);
        alert('¡Descarga completada! Revisa tu carpeta de descargas.');
    }, 1000);
}

// Mostrar mensaje de bienvenida especial
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 2rem;
            border-radius: 20px;
            text-align: center;
            z-index: 1000;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        welcomeMessage.innerHTML = `
            <h2>¡Bienvenido a la Zona de Aprendizaje! 🎓</h2>
            <p>Aquí encontrarás recursos increíbles para seguir aprendiendo química</p>
            <button onclick="this.parentElement.remove()" style="
                background: white;
                color: #667eea;
                border: none;
                padding: 10px 20px;
                border-radius: 25px;
                font-weight: bold;
                cursor: pointer;
                margin-top: 1rem;
            ">¡Empezar!</button>
        `;
        document.body.appendChild(welcomeMessage);
    }, 1500);
});

// Efectos especiales para las tarjetas de conceptos
document.addEventListener('DOMContentLoaded', function() {
    const conceptCards = document.querySelectorAll('.concept-card');
    
    conceptCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
        });
        
        // Efecto de click
        card.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
});

// Animación para los datos curiosos
document.addEventListener('DOMContentLoaded', function() {
    const factItems = document.querySelectorAll('.fact-item');
    
    factItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.classList.add('fade-in');
    });
});

// Agregar estilos CSS para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .fade-in {
        animation: fadeIn 0.8s ease-in forwards;
        opacity: 0;
    }
    
    @keyframes fadeIn {
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);