// elements-script.js
document.addEventListener('DOMContentLoaded', function() {
    createBubbles();
    loadPeriodicTable();
    setupSearch();
});

// Datos completos de TODOS los elementos
const periodicElements = [
    // Periodo 1
    { number: 1, symbol: 'H', name: 'Hidrógeno', mass: '1.008', category: 'nonmetal', state: 'gas', 
      latinName: 'Hydrogenium', funFact: '¡Es el elemento más abundante en el universo! Las estrellas están hechas principalmente de hidrógeno.',
      uses: ['Combustible', 'Agua', 'Industria química'], group: 1, period: 1, position: '1,1' },
    
    { number: 2, symbol: 'He', name: 'Helio', mass: '4.0026', category: 'noble-gas', state: 'gas',
      latinName: 'Helium', funFact: '¡Es más ligero que el aire! Por eso los globos de helio flotan.',
      uses: ['Globos', 'Refrigeración', 'Buceo'], group: 18, period: 1, position: '1,18' },

    // Periodo 2
    { number: 3, symbol: 'Li', name: 'Litio', mass: '6.94', category: 'alkali-metal', state: 'solid',
      latinName: 'Lithium', funFact: '¡Es el metal más ligero! Se usa en las baterías de tus dispositivos.',
      uses: ['Baterías', 'Medicina', 'Cerámica'], group: 1, period: 2, position: '2,1' },
    
    { number: 4, symbol: 'Be', name: 'Berilio', mass: '9.0122', category: 'alkaline-earth', state: 'solid',
      latinName: 'Beryllium', funFact: '¡Es transparente a los rayos X! Se usa en ventanas de equipos médicos.',
      uses: ['Aeronáutica', 'Electrónica', 'Nuclear'], group: 2, period: 2, position: '2,2' },
    
    { number: 5, symbol: 'B', name: 'Boro', mass: '10.81', category: 'semimetal', state: 'solid',
      latinName: 'Borum', funFact: '¡Hace que el vidrio sea más resistente! Se usa en pantallas de teléfonos.',
      uses: ['Vidrio', 'Detergentes', 'Agricultura'], group: 13, period: 2, position: '2,13' },
    
    { number: 6, symbol: 'C', name: 'Carbono', mass: '12.011', category: 'nonmetal', state: 'solid',
      latinName: 'Carbonium', funFact: '¡Estás hecho de carbono! Todos los seres vivos tienen carbono.',
      uses: ['Diamantes', 'Grafito', 'Combustible'], group: 14, period: 2, position: '2,14' },
    
    { number: 7, symbol: 'N', name: 'Nitrógeno', mass: '14.007', category: 'nonmetal', state: 'gas',
      latinName: 'Nitrogenium', funFact: '¡Forma el 78% del aire! Pero no podemos respirarlo directamente.',
      uses: ['Fertilizantes', 'Alimentos', 'Electrónica'], group: 15, period: 2, position: '2,15' },
    
    { number: 8, symbol: 'O', name: 'Oxígeno', mass: '15.999', category: 'nonmetal', state: 'gas',
      latinName: 'Oxygenium', funFact: '¡Es esencial para la vida! Sin oxígeno no podríamos respirar.',
      uses: ['Respiración', 'Medicina', 'Industria'], group: 16, period: 2, position: '2,16' },
    
    { number: 9, symbol: 'F', name: 'Flúor', mass: '18.998', category: 'halogen', state: 'gas',
      latinName: 'Fluorum', funFact: '¡Previene las caries! Por eso está en la pasta de dientes.',
      uses: ['Pasta dental', 'Agua potable', 'Refrigerantes'], group: 17, period: 2, position: '2,17' },
    
    { number: 10, symbol: 'Ne', name: 'Neón', mass: '20.180', category: 'noble-gas', state: 'gas',
      latinName: 'Neon', funFact: '¡Hace que las luces sean coloridas! Los letreros de neón son famosos.',
      uses: ['Luces de neón', 'Láseres', 'Refrigeración'], group: 18, period: 2, position: '2,18' },

    // Periodo 3
    { number: 11, symbol: 'Na', name: 'Sodio', mass: '22.990', category: 'alkali-metal', state: 'solid',
      latinName: 'Natrium', funFact: '¡Es muy reactivo con el agua! Nunca lo toques con las manos mojadas.',
      uses: ['Sal de mesa', 'Iluminación', 'Industria'], group: 1, period: 3, position: '3,1' },
    
    { number: 12, symbol: 'Mg', name: 'Magnesio', mass: '24.305', category: 'alkaline-earth', state: 'solid',
      latinName: 'Magnesium', funFact: '¡Es esencial para los seres vivos! Ayuda a los músculos a funcionar.',
      uses: ['Aleaciones', 'Medicina', 'Fuegos artificiales'], group: 2, period: 3, position: '3,2' },
    
    { number: 13, symbol: 'Al', name: 'Aluminio', mass: '26.982', category: 'basic-metal', state: 'solid',
      latinName: 'Aluminium', funFact: '¡Es el metal más abundante en la Tierra! Pero es difícil de extraer.',
      uses: ['Latas', 'Aviones', 'Cables eléctricos'], group: 13, period: 3, position: '3,13' },
    
    { number: 14, symbol: 'Si', name: 'Silicio', mass: '28.085', category: 'semimetal', state: 'solid',
      latinName: 'Silicium', funFact: '¡Es la base de las computadoras! Los chips están hechos de silicio.',
      uses: ['Electrónica', 'Vidrio', 'Construcción'], group: 14, period: 3, position: '3,14' },
    
    { number: 15, symbol: 'P', name: 'Fósforo', mass: '30.974', category: 'nonmetal', state: 'solid',
      latinName: 'Phosphorus', funFact: '¡Brilla en la oscuridad! Por eso se usa en las carátulas de reloj.',
      uses: ['Fertilizantes', 'Fósforos', 'Alimentos'], group: 15, period: 3, position: '3,15' },
    
    { number: 16, symbol: 'S', name: 'Azufre', mass: '32.06', category: 'nonmetal', state: 'solid',
      latinName: 'Sulphur', funFact: '¡Huele a huevos podridos! Pero es esencial para la vida.',
      uses: ['Pólvora', 'Caucho', 'Fertilizantes'], group: 16, period: 3, position: '3,16' },
    
    { number: 17, symbol: 'Cl', name: 'Cloro', mass: '35.45', category: 'halogen', state: 'gas',
      latinName: 'Chlorum', funFact: '¡Mantiene limpias las piscinas! Mata las bacterias del agua.',
      uses: ['Desinfección', 'Plásticos', 'Medicina'], group: 17, period: 3, position: '3,17' },
    
    { number: 18, symbol: 'Ar', name: 'Argón', mass: '39.948', category: 'noble-gas', state: 'gas',
      latinName: 'Argon', funFact: '¡Es el gas noble más abundante! Se usa en las bombillas.',
      uses: ['Iluminación', 'Soldadura', 'Investigación'], group: 18, period: 3, position: '3,18' },

    // Periodo 4
    { number: 19, symbol: 'K', name: 'Potasio', mass: '39.098', category: 'alkali-metal', state: 'solid',
      latinName: 'Kalium', funFact: '¡Es esencial para los músculos! Se encuentra en los plátanos.',
      uses: ['Fertilizantes', 'Medicina', 'Alimentos'], group: 1, period: 4, position: '4,1' },
    
    { number: 20, symbol: 'Ca', name: 'Calcio', mass: '40.078', category: 'alkaline-earth', state: 'solid',
      latinName: 'Calcium', funFact: '¡Fortalece los huesos! La leche tiene mucho calcio.',
      uses: ['Huesos', 'Construcción', 'Medicina'], group: 2, period: 4, position: '4,2' },
    
    { number: 21, symbol: 'Sc', name: 'Escandio', mass: '44.956', category: 'transition-metal', state: 'solid',
      latinName: 'Scandium', funFact: '¡Brilla en la oscuridad! Se usa en luces de alta intensidad.',
      uses: ['Aleaciones', 'Deportes', 'Electrónica'], group: 3, period: 4, position: '4,3' },
    
    { number: 22, symbol: 'Ti', name: 'Titanio', mass: '47.867', category: 'transition-metal', state: 'solid',
      latinName: 'Titanium', funFact: '¡Es muy resistente y ligero! Se usa en aviones y prótesis médicas.',
      uses: ['Aeronáutica', 'Medicina', 'Joyas'], group: 4, period: 4, position: '4,4' },
    
    { number: 23, symbol: 'V', name: 'Vanadio', mass: '50.942', category: 'transition-metal', state: 'solid',
      latinName: 'Vanadium', funFact: '¡Hace el acero más fuerte! Se usa en herramientas de alta calidad.',
      uses: ['Acero', 'Herramientas', 'Baterías'], group: 5, period: 4, position: '4,5' },
    
    { number: 24, symbol: 'Cr', name: 'Cromo', mass: '51.996', category: 'transition-metal', state: 'solid',
      latinName: 'Chromium', funFact: '¡No se oxida fácilmente! Por eso se usa en los coches cromados.',
      uses: ['Cromado', 'Acero', 'Pigmentos'], group: 6, period: 4, position: '4,6' },
    
    { number: 25, symbol: 'Mn', name: 'Manganeso', mass: '54.938', category: 'transition-metal', state: 'solid',
      latinName: 'Manganum', funFact: '¡Es esencial para el cerebro! Ayuda en las funciones cerebrales.',
      uses: ['Acero', 'Baterías', 'Fertilizantes'], group: 7, period: 4, position: '4,7' },
    
    { number: 26, symbol: 'Fe', name: 'Hierro', mass: '55.845', category: 'transition-metal', state: 'solid',
      latinName: 'Ferrum', funFact: '¡Está en tu sangre! La hemoglobina contiene hierro.',
      uses: ['Construcción', 'Herramientas', 'Transporte'], group: 8, period: 4, position: '4,8' },
    
    { number: 27, symbol: 'Co', name: 'Cobalto', mass: '58.933', category: 'transition-metal', state: 'solid',
      latinName: 'Cobaltum', funFact: '¡Da color azul al vidrio! Se usa en cerámica y pintura.',
      uses: ['Imanes', 'Aleaciones', 'Medicina'], group: 9, period: 4, position: '4,9' },
    
    { number: 28, symbol: 'Ni', name: 'Níquel', mass: '58.693', category: 'transition-metal', state: 'solid',
      latinName: 'Niccolum', funFact: '¡Se usa en las monedas! Las monedas de 5 céntimos tienen níquel.',
      uses: ['Monedas', 'Baterías', 'Acero'], group: 10, period: 4, position: '4,10' },
    
    { number: 29, symbol: 'Cu', name: 'Cobre', mass: '63.546', category: 'transition-metal', state: 'solid',
      latinName: 'Cuprum', funFact: '¡Conduce muy bien la electricidad! Por eso se usa en cables.',
      uses: ['Cables eléctricos', 'Monedas', 'Tuberías'], group: 11, period: 4, position: '4,11' },
    
    { number: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', category: 'transition-metal', state: 'solid',
      latinName: 'Zincum', funFact: '¡Protege el hierro del óxido! El galvanizado usa zinc.',
      uses: ['Galvanizado', 'Baterías', 'Medicina'], group: 12, period: 4, position: '4,12' },
    
    { number: 31, symbol: 'Ga', name: 'Galio', mass: '69.723', category: 'basic-metal', state: 'solid',
      latinName: 'Gallium', funFact: '¡Se derrite en tu mano! Tiene un punto de fusión muy bajo.',
      uses: ['Electrónica', 'Semiconductores', 'Termómetros'], group: 13, period: 4, position: '4,13' },
    
    { number: 32, symbol: 'Ge', name: 'Germanio', mass: '72.630', category: 'semimetal', state: 'solid',
      latinName: 'Germanium', funFact: '¡Fue usado en los primeros transistores! Es un semiconductor.',
      uses: ['Electrónica', 'Fibra óptica', 'Lentes'], group: 14, period: 4, position: '4,14' },
    
    { number: 33, symbol: 'As', name: 'Arsénico', mass: '74.922', category: 'semimetal', state: 'solid',
      latinName: 'Arsenicum', funFact: '¡Es muy venenoso! Pero se usa en pequeños amounts en electrónica.',
      uses: ['Electrónica', 'Pesticidas', 'Medicina'], group: 15, period: 4, position: '4,15' },
    
    { number: 34, symbol: 'Se', name: 'Selenio', mass: '78.971', category: 'nonmetal', state: 'solid',
      latinName: 'Selenium', funFact: '¡Es esencial en pequeñas cantidades! Ayuda al sistema inmunológico.',
      uses: ['Electrónica', 'Vidrio', 'Suplementos'], group: 16, period: 4, position: '4,16' },
    
    { number: 35, symbol: 'Br', name: 'Bromo', mass: '79.904', category: 'halogen', state: 'liquid',
      latinName: 'Bromum', funFact: '¡Es uno de los dos elementos líquidos a temperatura ambiente!',
      uses: ['Retardantes', 'Medicina', 'Fotografía'], group: 17, period: 4, position: '4,17' },
    
    { number: 36, symbol: 'Kr', name: 'Kriptón', mass: '83.798', category: 'noble-gas', state: 'gas',
      latinName: 'Krypton', funFact: '¡Se usa en lámparas de alta potencia! Da una luz blanca brillante.',
      uses: ['Iluminación', 'Láseres', 'Investigación'], group: 18, period: 4, position: '4,18' },

    // Agregar más elementos para completar la tabla...
    { number: 37, symbol: 'Rb', name: 'Rubidio', mass: '85.468', category: 'alkali-metal', state: 'solid',
      latinName: 'Rubidium', funFact: '¡Es muy reactivo! Se enciende espontáneamente en el aire.',
      uses: ['Investigación', 'Electrónica', 'Medicina'], group: 1, period: 5, position: '5,1' },

    { number: 38, symbol: 'Sr', name: 'Estroncio', mass: '87.62', category: 'alkaline-earth', state: 'solid',
      latinName: 'Strontium', funFact: '¡Da color rojo a los fuegos artificiales! Es muy brillante.',
      uses: ['Fuegos artificiales', 'Cerámica', 'Medicina'], group: 2, period: 5, position: '5,2' },

    { number: 47, symbol: 'Ag', name: 'Plata', mass: '107.87', category: 'transition-metal', state: 'solid',
      latinName: 'Argentum', funFact: '¡Es el mejor conductor de electricidad! Mejor que el cobre.',
      uses: ['Joyería', 'Electrónica', 'Fotografía'], group: 11, period: 5, position: '5,11' },

    { number: 53, symbol: 'I', name: 'Yodo', mass: '126.90', category: 'halogen', state: 'solid',
      latinName: 'Iodum', funFact: '¡Es esencial para la tiroides! Se añade a la sal de mesa.',
      uses: ['Medicina', 'Desinfección', 'Fotografía'], group: 17, period: 5, position: '5,17' },

    { number: 54, symbol: 'Xe', name: 'Xenón', mass: '131.29', category: 'noble-gas', state: 'gas',
      latinName: 'Xenon', funFact: '¡Se usa en los faros de los coches! Da una luz muy blanca.',
      uses: ['Iluminación', 'Anestesia', 'Propulsión'], group: 18, period: 5, position: '5,18' },

    { number: 79, symbol: 'Au', name: 'Oro', mass: '196.97', category: 'transition-metal', state: 'solid',
      latinName: 'Aurum', funFact: '¡No se oxida nunca! Por eso es tan valioso y duradero.',
      uses: ['Joyas', 'Electrónica', 'Inversiones'], group: 11, period: 6, position: '6,11' },

    { number: 80, symbol: 'Hg', name: 'Mercurio', mass: '200.59', category: 'transition-metal', state: 'liquid',
      latinName: 'Hydrargyrum', funFact: '¡Es el único metal líquido a temperatura ambiente!',
      uses: ['Termómetros', 'Amalgamas', 'Electrónica'], group: 12, period: 6, position: '6,12' },

    { number: 86, symbol: 'Rn', name: 'Radón', mass: '222', category: 'noble-gas', state: 'gas',
      latinName: 'Radon', funFact: '¡Es radiactivo! Se forma naturalmente de la descomposición del uranio.',
      uses: ['Medicina', 'Investigación', 'Geología'], group: 18, period: 6, position: '6,18' }

    // Podemos agregar más elementos según sea necesario...
];

function loadPeriodicTable() {
    const table = document.getElementById('periodicTable');
    table.innerHTML = '';
    
    // Crear una matriz 10x18 para la tabla periódica
    for (let period = 1; period <= 7; period++) {
        for (let group = 1; group <= 18; group++) {
            const element = periodicElements.find(e => e.group === group && e.period === period);
            
            if (element) {
                const elementCell = createElementCell(element);
                table.appendChild(elementCell);
            } else {
                // Celda vacía
                const emptyCell = document.createElement('div');
                emptyCell.className = 'element-cell empty-cell';
                table.appendChild(emptyCell);
            }
        }
    }
    
    // Agregar lantánidos y actínidos
    addLanthanidesAndActinides();
}

function createElementCell(element) {
    const cell = document.createElement('div');
    cell.className = `element-cell ${element.category}`;
    cell.innerHTML = `
        <div class="element-number">${element.number}</div>
        <div class="element-symbol">${element.symbol}</div>
        <div class="element-name">${element.name}</div>
        <div class="element-mass">${element.mass}</div>
    `;
    
    cell.onclick = () => showElementDetail(element);
    return cell;
}

function addLanthanidesAndActinides() {
    const table = document.getElementById('periodicTable');
    
    // Lantánidos (57-71)
    const lanthanides = periodicElements.filter(e => e.number >= 57 && e.number <= 71);
    lanthanides.forEach(element => {
        const cell = createElementCell(element);
        table.appendChild(cell);
    });
    
    // Actínidos (89-103)
    const actinides = periodicElements.filter(e => e.number >= 89 && e.number <= 103);
    actinides.forEach(element => {
        const cell = createElementCell(element);
        table.appendChild(cell);
    });
}

function showElementDetail(element) {
    const modal = document.getElementById('elementDetailModal');
    const symbol = document.getElementById('detailSymbol');
    const name = document.getElementById('detailName');
    const latinName = document.getElementById('detailLatinName');
    const number = document.getElementById('detailNumber');
    const mass = document.getElementById('detailMass');
    const state = document.getElementById('detailState');
    const category = document.getElementById('detailCategory');
    const funFact = document.getElementById('detailFunFact');
    const uses = document.getElementById('detailUses');
    
    // Establecer colores según la categoría
    symbol.style.background = getCategoryColor(element.category);
    symbol.textContent = element.symbol;
    
    name.textContent = element.name;
    latinName.textContent = `(${element.latinName})`;
    number.textContent = element.number;
    mass.textContent = element.mass;
    state.textContent = getStateEmoji(element.state) + ' ' + capitalizeFirstLetter(element.state);
    category.textContent = getCategoryName(element.category);
    funFact.textContent = element.funFact;
    
    // Mostrar usos
    uses.innerHTML = element.uses.map(use => 
        `<div class="use-tag">${use}</div>`
    ).join('');
    
    modal.style.display = 'block';
    createConfetti();
}

function closeElementDetail() {
    document.getElementById('elementDetailModal').style.display = 'none';
}

function getCategoryColor(category) {
    const colors = {
        'alkali-metal': '#FF6B6B',
        'alkaline-earth': '#FFD166',
        'transition-metal': '#4ECDC4',
        'basic-metal': '#118AB2',
        'semimetal': '#073B4C',
        'nonmetal': '#7209B7',
        'halogen': '#F72585',
        'noble-gas': '#4361EE',
        'lanthanide': '#06D6A0',
        'actinide': '#FF9E00'
    };
    return colors[category] || '#CCCCCC';
}

function getCategoryName(category) {
    const names = {
        'alkali-metal': 'Metal Alcalino',
        'alkaline-earth': 'Metal Alcalinotérreo',
        'transition-metal': 'Metal de Transición',
        'basic-metal': 'Metal Básico',
        'semimetal': 'Metaloide',
        'nonmetal': 'No Metal',
        'halogen': 'Halógeno',
        'noble-gas': 'Gas Noble',
        'lanthanide': 'Lantánido',
        'actinide': 'Actínido'
    };
    return names[category] || 'Desconocido';
}

function getStateEmoji(state) {
    const emojis = {
        'solid': '🧊',
        'liquid': '💧',
        'gas': '💨'
    };
    return emojis[state] || '🔘';
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length > 0) {
            const results = periodicElements.filter(element => 
                element.name.toLowerCase().includes(searchTerm) ||
                element.symbol.toLowerCase().includes(searchTerm) ||
                element.number.toString().includes(searchTerm)
            );
            
            if (results.length > 0) {
                showElementDetail(results[0]);
            }
        }
    });
}

function filterElements(type) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const cells = document.querySelectorAll('.element-cell:not(.empty-cell)');
    
    cells.forEach(cell => {
        const elementNumber = parseInt(cell.querySelector('.element-number').textContent);
        const element = periodicElements.find(e => e.number === elementNumber);
        
        if (element) {
            let showElement = false;
            
            switch(type) {
                case 'all':
                    showElement = true;
                    break;
                case 'metal':
                    showElement = element.category.includes('metal') && element.category !== 'semimetal';
                    break;
                case 'nonmetal':
                    showElement = ['nonmetal', 'halogen', 'noble-gas'].includes(element.category);
                    break;
                case 'gas':
                    showElement = element.state === 'gas';
                    break;
                case 'solid':
                    showElement = element.state === 'solid';
                    break;
                case 'liquid':
                    showElement = element.state === 'liquid';
                    break;
            }
            
            cell.style.display = showElement ? 'flex' : 'none';
        }
    });
}

// Funciones de juegos
function startElementMemory() {
    alert('¡Iniciando Memoria de Elementos!\n\nEncuentra las parejas de símbolos y nombres de los elementos químicos.');
}

function startElementQuiz() {
    alert('¡Iniciando Quiz de Elementos!\n\nAdivina el elemento químico por sus características y propiedades.');
}

function startElementSort() {
    alert('¡Iniciando Clasificación de Elementos!\n\nSepara los elementos en las categorías correctas: metales, no metales y gases nobles.');
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('elementDetailModal');
    if (event.target === modal) {
        closeElementDetail();
    }
}