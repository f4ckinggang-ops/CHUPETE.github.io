document.addEventListener("DOMContentLoaded", () => {
    // Referenciamos los lugares donde se mostrará la info del DNI
    const displayNombre = document.getElementById('dni-nombre');
    const displayNumeroDni = document.getElementById('dni-numero');

    // Traemos los datos de LocalStorage (o ponemos un texto por defecto si están vacíos)
    const nombreGuardado = localStorage.getItem('usuarioNombre') || 'Nombre no configurado';
    const dniGuardado = localStorage.getItem('usuarioDni') || 'DNI no configurado';

    // Inyectamos la información en el HTML
    if (displayNombre) {
        displayNombre.textContent = nombreGuardado;
    }
    if (displayNumeroDni) {
        displayNumeroDni.textContent = dniGuardado;
    }
});