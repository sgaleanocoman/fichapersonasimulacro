const botonModo = document.getElementById('toggle-mode');
const body = document.body;
const CLASE_DARK_MODE = 'dark-mode'; 
const STORAGE_KEY = 'themePreference'; 

// Función para cargar la preferencia al iniciar la página
function cargarPreferencia() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    
    if (savedTheme === 'dark') {
        body.classList.add(CLASE_DARK_MODE);
        botonModo.textContent = 'Modo Claro'; 
    } else {
        // Asegura que el texto sea correcto si no hay preferencia o es 'light'
        botonModo.textContent = 'Modo Oscuro';
    }
}

// Función para cambiar el modo y guardar la preferencia
function toggleDarkMode() {
    // 1. Alterna la clase 'dark-mode'
    body.classList.toggle(CLASE_DARK_MODE);

    // 2. Guarda la preferencia actualizada
    if (body.classList.contains(CLASE_DARK_MODE)) {
        localStorage.setItem(STORAGE_KEY, 'dark');
        botonModo.textContent = 'Modo Claro';
    } else {
        localStorage.setItem(STORAGE_KEY, 'light');
        botonModo.textContent = 'Modo Oscuro';
    }
}

// Asignación de Eventos
window.addEventListener('load', cargarPreferencia); // Carga al inicio
botonModo.addEventListener('click', toggleDarkMode); // Cambia al hacer clic

// ==========================================================
// LA LÓGICA DE VALIDACIÓN DEL FORMULARIO CONTINÚA AQUÍ ABAJO...
// (El resto de tu código de validación va después de este bloque)
// ==========================================================





const formulario = document.getElementById('formulario-contacto');
const inputNombre = document.getElementById('input-nombre');
const inputEmail = document.getElementById('input-email');
const inputMensaje = document.getElementById('mensaje');

const errorNombre = document.getElementById('error-nombre');
const errorEmail = document.getElementById('error-email');
const errorMensaje = document.getElementById('error-mensaje');
const mensajeExito = document.getElementById('mensaje-exito');

formulario.addEventListener('submit', function(e) {
    // 1. Siempre prevenimos el envío al inicio para validar
    e.preventDefault(); 
    
    let esValido = true; // Controla si todo el formulario pasa

    // --- Limpieza de Errores e Inputs ---
    
    // Limpiamos los mensajes y clases de error antes de empezar
    errorNombre.textContent = '';
    errorEmail.textContent = '';
    errorMensaje.textContent = '';
    inputNombre.classList.remove('input-error');
    inputEmail.classList.remove('input-error');
    inputMensaje.classList.remove('input-error');
    mensajeExito.style.display = 'none';

    // ----------------------------------------------------
    // VALIDACIÓN 1: NOMBRE (No vacío y mínimo 3 caracteres)
    // ----------------------------------------------------
    if (inputNombre.value.trim().length < 3) {
        errorNombre.textContent = 'El nombre es obligatorio y debe tener al menos 3 letras.';
        inputNombre.classList.add('input-error');
        esValido = false;
    }

    // ----------------------------------------------------
    // VALIDACIÓN 2: EMAIL (No vacío y contiene el símbolo '@')
    // ----------------------------------------------------
    if (inputEmail.value.trim() === '' || !inputEmail.value.includes('@')) {
        errorEmail.textContent = 'Ingrese un email válido (debe tener @).';
        inputEmail.classList.add('input-error');
        esValido = false;
    }

    // ----------------------------------------------------
    // VALIDACIÓN 3: MENSAJE (No vacío)
    // ----------------------------------------------------
    if (inputMensaje.value.trim() === '') {
        errorMensaje.textContent = 'El mensaje no puede estar vacío.';
        inputMensaje.classList.add('input-error');
        esValido = false;
    }

    // ----------------------------------------------------
    // RESULTADO FINAL
    // ----------------------------------------------------
    if (esValido) {
        // Si todo es válido, mostramos éxito
        mensajeExito.style.display = 'block'; 
        formulario.reset(); // Limpiamos el formulario
    }
});