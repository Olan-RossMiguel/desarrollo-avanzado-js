// Simulando una base de datos de mesas
let mesasDisponibles = 5;  // Número de mesas disponibles para reservar

// Función que simula la verificación de disponibilidad de mesas
function verificarDisponibilidad(mesasSolicitadas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mesasSolicitadas <= mesasDisponibles) {
        resolve("Mesas disponibles. Reservando...");
      } else {
        reject("No hay suficientes mesas disponibles.");
      }
    }, 2000);  
  });
}

// Función que simula el envío de un correo de confirmación
function enviarConfirmacionReserva(nombreCliente) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = Math.random() > 0.2;  
      if (exito) {
        resolve(`Correo enviado a ${nombreCliente}. ¡Reserva confirmada!`);
      } else {
        reject("Error al enviar el correo de confirmación.");
      }
    }, 1500);    });
}

// Función principal para manejar una reserva
async function hacerReserva(nombreCliente, mesasSolicitadas) {
  try {
    console.log("Verificando disponibilidad de mesas...");
    const disponibilidad = await verificarDisponibilidad(mesasSolicitadas);
    console.log(disponibilidad);

    // Actualizar las mesas disponibles (simula la reserva)
    mesasDisponibles -= mesasSolicitadas;

    console.log("Enviando confirmación por correo...");
    const confirmacion = await enviarConfirmacionReserva(nombreCliente);
    console.log(confirmacion);
  } catch (error) {
    console.log("Error:", error);
  }
}


hacerReserva("Miguel Olan", 1);
setTimeout(() => hacerReserva("Susana", 2), 5000);