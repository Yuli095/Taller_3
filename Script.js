// =====================================================
// FUNCIONES MODALES
// =====================================================

// Función para abrir el modal
function abrirModal(numModal) {
    const modal = document.getElementById("modal" + numModal);
    modal.style.display = "block";
}

// Función para cerrar el modal
function cerrarModal(numModal) {
    const modal = document.getElementById("modal" + numModal);
    modal.style.display = "none";
}

// Cerrar el modal si se hace clic fuera del contenido
window.onclick = function(event) {
    // Verificar si el clic fue en un modal (no en el contenido del modal)
    if (event.target.classList.contains("modal")) {
        event.target.style.display = "none";
    }
}

// =====================================================
// FUNCIONES DEL CARRUSEL DE LIBROS
// =====================================================

let posicionCarrusel = 0;

function moverCarrusel(direccion) {
    const track = document.getElementById('librosTrack');
    const items = document.querySelectorAll('.libro-item');
    
    if (items.length === 0) return;
    
    const ancho = items[0].offsetWidth + 20; // 20px es el gap
    
    posicionCarrusel += direccion * ancho;
    
    // Límite izquierdo
    if (posicionCarrusel > 0) {
        posicionCarrusel = 0;
    }
    
    // Límite derecho (permitir desplazamiento hasta ver el último item)
    const maxDesplazamiento = -(items.length - 3) * ancho;
    if (posicionCarrusel < maxDesplazamiento) {
        posicionCarrusel = maxDesplazamiento;
    }
    
    track.style.transform = `translateX(${posicionCarrusel}px)`;
}

// =====================================================
// FUNCIONES DE CATEGORÍAS
// =====================================================

// Obtener categorías seleccionadas
function obtenerCategoriasSeleccionadas() {
    const checkboxes = document.querySelectorAll('input[name="genero"]:checked');
    const categorias = Array.from(checkboxes).map(cb => cb.value);
    return categorias;
}

// Escuchar cambios en los checkboxes
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('input[name="genero"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const categorias = obtenerCategoriasSeleccionadas();
            console.log('Categorías seleccionadas:', categorias);
            // Aquí puedes agregar lógica para filtrar libros según las categorías seleccionadas
        });
    });
});
