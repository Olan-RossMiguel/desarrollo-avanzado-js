


const form = document.getElementById('myForm');

form.addEventListener('submit', function(event) {
  event.preventDefault(); // Previene el envío automático del formulario
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  console.log(`Nombre: ${name}, Correo: ${email}`);
});

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
  
    if (!email.includes('@')) {
      alert('Por favor, introduce un correo electrónico válido.');
      return;
    }
  
    alert('Formulario enviado correctamente.');
  });

  const checkbox = document.querySelector('input[type="checkbox"]');

console.log(checkbox.checked); // true o false

const selectedRadio = document.querySelector('input[name="genero"]:checked');

console.log(selectedRadio.value);

const ciudad = document.getElementById('ciudad');

console.log(ciudad.value); // Valor de la opción seleccionada