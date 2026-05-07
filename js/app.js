document.getElementById('contactForm').addEventListener('submit', function(event) {

    
    event.preventDefault();

    
    document.getElementById('nombreError').textContent = '';
    document.getElementById('apellidoError').textContent = '';
    document.getElementById('telefonoError').textContent = '';

    
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const telefono = document.getElementById('telefono').value.trim();

    let isValid = true; 

    
    if (nombre === '') {
        document.getElementById('nombreError').textContent = 'El nombre es obligatorio.';
        isValid = false;
    }

    
    if (apellido === '') {
        document.getElementById('apellidoError').textContent = 'El apellido es obligatorio.';
        isValid = false;
    }

    
    if (telefono === '') {
        document.getElementById('telefonoError').textContent = 'El teléfono es obligatorio.';
        isValid = false;
    }

    
    if (isValid) {
        alert("Formulario enviado correctamente!");
        
    }

});