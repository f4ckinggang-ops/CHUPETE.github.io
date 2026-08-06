document.addEventListener("DOMContentLoaded", () => {
    // Referencias a los elementos del DOM
    const btnHijos = document.getElementById('btn-hijos');
    const modalEditar = document.getElementById('modal-editar');
    const overlay = document.getElementById('overlay');
    const btnGuardar = document.getElementById('btn-guardar');
    const btnCerrar = document.getElementById('btn-cerrar');
    
    const saludoIndex = document.getElementById('saludo-index');
    const inputNombre = document.getElementById('input-nombre');
    const inputNumeroDni = document.getElementById('input-numero-dni');

    // Función para cargar los datos desde LocalStorage al iniciar
    const cargarDatos = () => {
        const nombreGuardado = localStorage.getItem('usuarioNombre');
        if (nombreGuardado) {
            saludoIndex.textContent = `¡Hola ${nombreGuardado}!`;
            inputNombre.value = nombreGuardado;
        }
        
        const dniGuardado = localStorage.getItem('usuarioDni');
        if (dniGuardado) {
            inputNumeroDni.value = dniGuardado;
        }
    };

    // Ejecutamos la carga de datos
    cargarDatos();

    // 1. Abrir menú al tocar el botón HIJOS
    btnHijos.addEventListener('click', () => {
        modalEditar.classList.add('active');
        overlay.classList.add('active');
    });

    // 2. Cerrar menú
    const cerrarModal = () => {
        modalEditar.classList.remove('active');
        overlay.classList.remove('active');
    };
    btnCerrar.addEventListener('click', cerrarModal);
    overlay.addEventListener('click', cerrarModal);

    // 3. Guardar datos ingresados
    btnGuardar.addEventListener('click', () => {
        const nuevoNombre = inputNombre.value.trim();
        const nuevoDni = inputNumeroDni.value.trim();

        if (nuevoNombre) {
            // Guardamos en LocalStorage para que la página de DNI lo pueda leer
            localStorage.setItem('usuarioNombre', nuevoNombre);
            localStorage.setItem('usuarioDni', nuevoDni);
            
            cargarDatos(); // Actualizamos el saludo instantáneamente
            cerrarModal(); // Cerramos el menú
            alert("¡Datos guardados con éxito!");
        } else {
            alert("Por favor, ingresá al menos un nombre.");
        }
    });
});