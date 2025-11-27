// Base de datos de productos
const productos = [
    {
        id: 1,
        nombre: "Camisa Casual Azul",
        precio: 29.99,
        categoria: "camisas",
        imagen: "https://mbo.com.pe/cdn/shop/files/Mbo_EcommerceCampana9102.jpg?v=1756154470",
        oferta: false
    },
    {
        id: 2,
        nombre: "Pantalón Chino Beige",
        precio: 39.99,
        categoria: "pantalones",
        imagen: "https://www.cocorico.store/cdn/shop/files/chino-beige-2.jpg?v=1752477353",
        oferta: false
    },
    {
        id: 3,
        nombre: "Zapatos de Cuero Marrón",
        precio: 79.99,
        categoria: "zapatos",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtx5OBaWC8KMVsK5F2WJg13wANWoGJkkqtnA&s",
        oferta: true
    },
    {
        id: 4,
        nombre: "Cinturón de Cuero Negro",
        precio: 24.99,
        categoria: "accesorios",
        imagen: "https://calimodpruebaio.vtexassets.com/arquivos/ids/282357/4AAC0320002_1-correa-casual-de-cuero-color-negro.jpg?v=638706562861770000",
        oferta: false
    },
    {
        id: 5,
        nombre: "Camisa Formal Blanca",
        precio: 34.99,
        categoria: "camisas",
        imagen: "https://mbo.com.pe/cdn/shop/files/Mbo_Ecommerce5068.jpg?v=1756154632&width=1080",
        oferta: true
    },
    {
        id: 6,
        nombre: "Jeans Slim Fit",
        precio: 49.99,
        categoria: "pantalones",
        imagen: "https://levisperu.vtexassets.com/arquivos/ids/424568/04511-1163_1.jpg?v=638652104151470000",
        oferta: false
    },
    {
        id: 7,
        nombre: "Zapatillas Deportivas",
        precio: 59.99,
        categoria: "zapatos",
        imagen: "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/1a43f45b6d04d64d1ccb7c55a65dc6bb.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",
        oferta: false
    },
    {
        id: 8,
        nombre: "Gorra Baseball",
        precio: 19.99,
        categoria: "accesorios",
        imagen: "https://m.media-amazon.com/images/I/61j-nUQuKRL._AC_SL1100_.jpg",
        oferta: true
    }
];

// Variables globales
let carrito = [];
let filtroActual = 'todos';

// Elementos del DOM
const gridProductos = document.getElementById('grid-productos');
const gridOfertas = document.querySelector('.grid-ofertas');
const filtroBtns = document.querySelectorAll('.filtro-btn');
const modalCarrito = document.getElementById('modal-carrito');
const itemsCarrito = document.getElementById('items-carrito');
const totalPrecio = document.getElementById('total-precio');
const contadorCarrito = document.getElementById('contador-carrito');
const carritoIcono = document.querySelector('.carrito-icono');
const cerrarModal = document.querySelector('.cerrar');
const finalizarCompraBtn = document.getElementById('finalizar-compra');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    cargarOfertas();
    configurarFiltros();
    configurarCarrito();
    
    // Verificar si hay datos en localStorage
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
});

// Cargar productos en la página
function cargarProductos() {
    gridProductos.innerHTML = '';
    
    const productosFiltrados = filtroActual === 'todos' 
        ? productos 
        : productos.filter(producto => producto.categoria === filtroActual);
    
    productosFiltrados.forEach(producto => {
        const productoElemento = document.createElement('div');
        productoElemento.classList.add('producto');
        productoElemento.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-imagen">
            <div class="producto-info">
                <h3 class="producto-titulo">${producto.nombre}</h3>
                <p class="producto-precio">$${producto.precio.toFixed(2)}</p>
                <button class="producto-btn" data-id="${producto.id}">Agregar al Carrito</button>
            </div>
        `;
        gridProductos.appendChild(productoElemento);
    });
    
    // Agregar event listeners a los botones de agregar al carrito
    document.querySelectorAll('.producto-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            agregarAlCarrito(id);
        });
    });
}

// Cargar productos en oferta
function cargarOfertas() {
    gridOfertas.innerHTML = '';
    
    const productosOferta = productos.filter(producto => producto.oferta);
    
    productosOferta.forEach(producto => {
        const ofertaElemento = document.createElement('div');
        ofertaElemento.classList.add('producto', 'oferta');
        ofertaElemento.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-imagen">
            <div class="producto-info">
                <h3 class="producto-titulo">${producto.nombre}</h3>
                <p class="producto-precio">$${producto.precio.toFixed(2)}</p>
                <button class="producto-btn" data-id="${producto.id}">Agregar al Carrito</button>
            </div>
        `;
        gridOfertas.appendChild(ofertaElemento);
    });
    
    // Agregar event listeners a los botones de oferta
    document.querySelectorAll('.grid-ofertas .producto-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            agregarAlCarrito(id);
        });
    });
}

// Configurar filtros de productos
function configurarFiltros() {
    filtroBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remover clase active de todos los botones
            filtroBtns.forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            e.target.classList.add('active');
            
            // Actualizar filtro y recargar productos
            filtroActual = e.target.dataset.categoria;
            cargarProductos();
        });
    });
}

// Configurar funcionalidad del carrito
function configurarCarrito() {
    // Abrir modal del carrito
    carritoIcono.addEventListener('click', () => {
        modalCarrito.style.display = 'block';
    });
    
    // Cerrar modal del carrito
    cerrarModal.addEventListener('click', () => {
        modalCarrito.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target === modalCarrito) {
            modalCarrito.style.display = 'none';
        }
    });
    
    // Finalizar compra
    finalizarCompraBtn.addEventListener('click', finalizarCompra);
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    
    if (producto) {
        const itemExistente = carrito.find(item => item.id === id);
        
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        actualizarCarrito();
        mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    }
}

// Actualizar visualización del carrito
function actualizarCarrito() {
    // Actualizar contador
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    contadorCarrito.textContent = totalItems;
    
    // Actualizar items del carrito
    itemsCarrito.innerHTML = '';
    
    if (carrito.length === 0) {
        itemsCarrito.innerHTML = '<p>Tu carrito está vacío</p>';
        totalPrecio.textContent = '0';
        return;
    }
    
    let total = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        const itemElemento = document.createElement('div');
        itemElemento.classList.add('item-carrito');
        itemElemento.innerHTML = `
            <div class="item-info">
                <img src="${item.imagen}" alt="${item.nombre}" class="item-imagen">
                <div>
                    <h4>${item.nombre}</h4>
                    <p>$${item.precio.toFixed(2)}</p>
                </div>
            </div>
            <div class="cantidad-control">
                <button class="cantidad-btn disminuir" data-id="${item.id}">-</button>
                <span class="cantidad">${item.cantidad}</span>
                <button class="cantidad-btn aumentar" data-id="${item.id}">+</button>
            </div>
            <p class="subtotal">$${subtotal.toFixed(2)}</p>
            <button class="eliminar-item" data-id="${item.id}">Eliminar</button>
        `;
        itemsCarrito.appendChild(itemElemento);
    });
    
    // Actualizar total
    totalPrecio.textContent = total.toFixed(2);
    
    // Agregar event listeners a los controles de cantidad
    document.querySelectorAll('.disminuir').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            cambiarCantidad(id, -1);
        });
    });
    
    document.querySelectorAll('.aumentar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            cambiarCantidad(id, 1);
        });
    });
    
    document.querySelectorAll('.eliminar-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            eliminarDelCarrito(id);
        });
    });
    
    // Guardar carrito en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Cambiar cantidad de un item en el carrito
function cambiarCantidad(id, cambio) {
    const item = carrito.find(item => item.id === id);
    
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(id);
        } else {
            actualizarCarrito();
        }
    }
}

// Eliminar producto del carrito
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

// Finalizar compra
function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    alert(`¡Gracias por tu compra! Total: $${total.toFixed(2)}\nEn un sistema real, aquí procederías al pago.`);
    
    // Vaciar carrito
    carrito = [];
    actualizarCarrito();
    modalCarrito.style.display = 'none';
    
    // Limpiar localStorage
    localStorage.removeItem('carrito');
}

// Mostrar notificación
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #2ecc71;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1001;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        transition: opacity 0.3s;
    `;
    
    document.body.appendChild(notificacion);
    
    // Remover notificación después de 3 segundos
    setTimeout(() => {
        notificacion.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notificacion);
        }, 300);
    }, 3000);
}