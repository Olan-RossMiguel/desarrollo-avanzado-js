

document.getElementById('registroEvento').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita el envío automático

    // Limpiar estilos anteriores
    document.querySelectorAll('input, .checkbox-group, .radio-group').forEach(el => {
      el.style.border = '';
    });

    // Obtener valores
    const nombre = document.getElementById('nombre');
    const correo = document.getElementById('correo');
    const telefono = document.getElementById('telefono');
    const intereses = document.querySelectorAll('input[name="intereses"]:checked');
    const horario = document.querySelector('input[name="horario"]:checked');
    const fecha = document.getElementById('fecha');
    const hora = document.getElementById('hora');
    const archivo = document.getElementById('archivo');

    let valido = true;

    if (!nombre.value.trim()) {
      nombre.style.border = '2px solid red';
      valido = false;
    }

    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoRegex.test(correo.value)) {
      correo.style.border = '2px solid red';
      valido = false;
    }

    const telefonoRegex = /^\d+$/;
    if (!telefonoRegex.test(telefono.value)) {
      telefono.style.border = '2px solid red';
      valido = false;
    }

    if (intereses.length === 0) {
      document.querySelector('.checkbox-group').style.border = '2px solid red';
      valido = false;
    }

    if (!horario) {
      document.querySelector('.radio-group').style.border = '2px solid red';
      valido = false;
    }

    if (archivo.files.length > 0) {
      const file = archivo.files[0];
      const isPdf = file.type === 'application/pdf';
      const maxSize = 2 * 1024 * 1024;
      if (!isPdf || file.size > maxSize) {
        archivo.style.border = '2px solid red';
        alert('El archivo debe ser un PDF de máximo 2 MB.');
        valido = false;
      }
    }

    if (!valido) {
      alert('Por favor corrige los campos marcados en rojo.');
      return;
    }

    alert('Registro exitoso. ¡Gracias por registrarte!');
  });


