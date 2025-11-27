document.addEventListener('DOMContentLoaded', function() {
    // Establecer fecha actual
    const now = new Date();
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    const fechaFormateada = now.toLocaleDateString('es-ES', options);
    
    document.getElementById('fecha-actual').textContent += fechaFormateada;
    document.getElementById('fecha-input').value = fechaFormateada;
    
    // Inicializar toast de Bootstrap
    const successToast = new bootstrap.Toast(document.getElementById('successToast'));
    
    // Inicializar modal
    const registrosModal = new bootstrap.Modal(document.getElementById('registrosModal'));
    
    // Cargar datos guardados si existen
    cargarDatosGuardados();
    
    // Guardar datos automáticamente mientras se escribe
    const formInputs = document.querySelectorAll('#futForm input, #futForm textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', guardarDatosTemporalmente);
    });
    
    // Manejar envío del formulario
    document.getElementById('futForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener datos del formulario
        const formData = new FormData(this);
        const futData = {};
        
        for (const [key, value] of formData.entries()) {
            futData[key] = value;
        }
        
        // Obtener FUTs existentes o inicializar array
        let futsGuardados = JSON.parse(localStorage.getItem('futs') || '[]');
        
        // Agregar nuevo FUT
        futsGuardados.push({
            ...futData,
            id: Date.now(), // ID único basado en timestamp
            fechaCreacion: new Date().toISOString(),
            estado: 'Pendiente' // Estado inicial
        });
        
        // Guardar en localStorage
        localStorage.setItem('futs', JSON.stringify(futsGuardados));
        
        // Limpiar el almacenamiento temporal
        localStorage.removeItem('fut_temporal');
        
        // Mostrar mensaje de éxito
        successToast.show();
        
        // Resetear formulario después de un breve tiempo
        setTimeout(() => {
            this.reset();
            // Restablecer valores predeterminados
            document.querySelector('[name="dirigido_a"]').value = "Directora de la IESPPA";
            document.querySelector('[name="departamento"]').value = "Ucayali";
            document.querySelector('[name="provincia_distrito"]').value = "Padre Abad";
            document.getElementById('fecha-input').value = fechaFormateada;
        }, 1500);
    });
    
    // Función para guardar datos temporalmente
    function guardarDatosTemporalmente() {
        const formData = new FormData(document.getElementById('futForm'));
        const temporalData = {};
        
        for (const [key, value] of formData.entries()) {
            temporalData[key] = value;
        }
        
        localStorage.setItem('fut_temporal', JSON.stringify(temporalData));
    }
    
    // Función para cargar datos guardados
    function cargarDatosGuardados() {
        const datosTemporales = JSON.parse(localStorage.getItem('fut_temporal') || '{}');
        
        for (const key in datosTemporales) {
            const input = document.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = datosTemporales[key];
            }
        }
    }
    
    // Manejar botón cancelar
    document.getElementById('cancelarBtn').addEventListener('click', function() {
        if (confirm('¿Está seguro de que desea cancelar? Se perderán los datos no guardados.')) {
            localStorage.removeItem('fut_temporal');
            // Simular redirección (en un caso real sería window.location.href)
            alert('Redirigiendo al dashboard...');
        }
    });
    
    // Manejar botón ver registros
    document.getElementById('verRegistrosBtn').addEventListener('click', function() {
        mostrarRegistros();
        registrosModal.show();
    });
    
    // Función para mostrar registros en el modal
    function mostrarRegistros() {
        const contenedor = document.getElementById('contenedorRegistros');
        const futsGuardados = JSON.parse(localStorage.getItem('futs') || '[]');
        
        if (futsGuardados.length === 0) {
            contenedor.innerHTML = `
                <div class="alert alert-info text-center">
                    <i class="fas fa-info-circle me-2"></i> No hay registros guardados.
                </div>
            `;
            return;
        }
        
        // Ordenar registros por fecha (más recientes primero)
        futsGuardados.sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
        
        let html = '<div class="row">';
        
        futsGuardados.forEach((fut, index) => {
            const fechaCreacion = new Date(fut.fechaCreacion);
            const fechaFormateada = fechaCreacion.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            // Determinar clase de badge según estado
            let badgeClass = 'bg-secondary';
            if (fut.estado === 'Pendiente') badgeClass = 'bg-warning';
            if (fut.estado === 'Aprobado') badgeClass = 'bg-success';
            if (fut.estado === 'Rechazado') badgeClass = 'bg-danger';
            
            html += `
                <div class="col-md-6 mb-3">
                    <div class="card registro-card h-100">
                        <div class="card-header registro-header d-flex justify-content-between align-items-center">
                            <span class="fw-bold">FUT #${futsGuardados.length - index}</span>
                            <span class="badge ${badgeClass} badge-estado">${fut.estado}</span>
                        </div>
                        <div class="card-body">
                            <h6 class="card-subtitle mb-2 text-muted">${fechaFormateada}</h6>
                            <p class="card-text"><strong>Solicitante:</strong> ${fut.nombres} ${fut.apellido_paterno} ${fut.apellido_materno}</p>
                            <p class="card-text"><strong>DNI:</strong> ${fut.dni}</p>
                            <p class="card-text"><strong>Resumen:</strong> ${fut.resumen_pedido.substring(0, 60)}...</p>
                            <button class="btn btn-sm btn-outline-primary ver-detalles-btn" data-id="${fut.id}">
                                <i class="fas fa-eye me-1"></i> Ver detalles
                            </button>
                            <button class="btn btn-sm btn-outline-danger eliminar-btn" data-id="${fut.id}">
                                <i class="fas fa-trash me-1"></i> Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        contenedor.innerHTML = html;
        
        // Agregar event listeners a los botones de ver detalles
        document.querySelectorAll('.ver-detalles-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                verDetallesFUT(id);
            });
        });
        
        // Agregar event listeners a los botones de eliminar
        document.querySelectorAll('.eliminar-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                eliminarFUT(id);
            });
        });
    }
    
    // Función para ver detalles de un FUT
    function verDetallesFUT(id) {
        const futsGuardados = JSON.parse(localStorage.getItem('futs') || '[]');
        const fut = futsGuardados.find(f => f.id == id);
        
        if (!fut) {
            alert('No se encontró el registro solicitado.');
            return;
        }
        
        const fechaCreacion = new Date(fut.fechaCreacion);
        const fechaFormateada = fechaCreacion.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Crear modal de detalles
        const detallesHTML = `
            <div class="modal fade" id="detallesModal" tabindex="-1" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-primary text-white">
                            <h5 class="modal-title">
                                <i class="fas fa-file-alt me-2"></i> Detalles del FUT
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <strong>Fecha de creación:</strong> ${fechaFormateada}
                                </div>
                                <div class="col-md-6">
                                    <strong>Estado:</strong> <span class="badge bg-warning">${fut.estado}</span>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <strong>I. RESUMEN DE SU PEDIDO:</strong>
                                <p class="mt-1">${fut.resumen_pedido}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong>II. DEPENDENCIA O AUTORIDAD A QUIEN SE DIRIGE:</strong>
                                <p class="mt-1">${fut.dirigido_a}</p>
                            </div>
                            
                            <div class="mb-3">
                                <strong>III. DATOS DEL SOLICITANTE:</strong>
                                <div class="mt-1">
                                    <p><strong>Nombres completos:</strong> ${fut.nombres} ${fut.apellido_paterno} ${fut.apellido_materno}</p>
                                    <p><strong>DNI:</strong> ${fut.dni}</p>
                                    <p><strong>Teléfono:</strong> ${fut.telefono}</p>
                                    <p><strong>Dirección:</strong> ${fut.direccion}</p>
                                    <p><strong>Departamento:</strong> ${fut.departamento}</p>
                                    <p><strong>Provincia/Distrito:</strong> ${fut.provincia_distrito}</p>
                                    <p><strong>Correo electrónico:</strong> ${fut.correo || 'No especificado'}</p>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <strong>V. FUNDAMENTACIÓN DEL PEDIDO:</strong>
                                <p class="mt-1">${fut.fundamento}</p>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Agregar el modal al documento
        document.body.insertAdjacentHTML('beforeend', detallesHTML);
        
        // Mostrar el modal
        const detallesModal = new bootstrap.Modal(document.getElementById('detallesModal'));
        detallesModal.show();
        
        // Eliminar el modal cuando se cierre
        document.getElementById('detallesModal').addEventListener('hidden.bs.modal', function() {
            this.remove();
        });
    }
    
    // Función para eliminar un FUT
    function eliminarFUT(id) {
        if (!confirm('¿Está seguro de que desea eliminar este registro? Esta acción no se puede deshacer.')) {
            return;
        }
        
        let futsGuardados = JSON.parse(localStorage.getItem('futs') || '[]');
        futsGuardados = futsGuardados.filter(f => f.id != id);
        
        localStorage.setItem('futs', JSON.stringify(futsGuardados));
        
        // Volver a cargar los registros
        mostrarRegistros();
        
        // Mostrar mensaje de éxito
        const toast = document.createElement('div');
        toast.className = 'toast align-items-center text-white bg-danger border-0';
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fas fa-trash me-2"></i> Registro eliminado correctamente
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        document.querySelector('.toast-container').appendChild(toast);
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        // Eliminar el toast después de que se oculte
        toast.addEventListener('hidden.bs.toast', function() {
            this.remove();
        });
    }
});