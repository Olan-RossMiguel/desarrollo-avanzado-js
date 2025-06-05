const planetas = require('./planetas');

const cowsay = require('cowsay');
const chalk = require('chalk');

// Definimos colores
const colors = {
  titulo: chalk.bold.hex('#FF5733'),  
  subtitulo: chalk.hex('#3498db'),    
  dato: chalk.hex('#2ecc71'),
  valor: chalk.italic.hex('#f1c40f'),
  separador: chalk.gray.dim           
};

planetas.forEach(planeta => {
  // Construimos el mensaje con colores
  const mensaje = `
${colors.titulo(`=== ${planeta.nombre.toUpperCase()} ===`)}
${colors.subtitulo('Tipo:')} ${colors.valor(planeta.tipo)}
${colors.subtitulo('Descripción:')} ${colors.dato(planeta.descripcion)}
${colors.subtitulo('Descubierto en:')} ${colors.valor(planeta.descubiertoEn)}
${colors.subtitulo('Distancia:')} ${colors.valor(planeta.distancia)}
${colors.subtitulo('Coordenadas:')} ${colors.valor(`${planeta.coordenadas.RA}, ${planeta.coordenadas.Dec}`)}
${colors.subtitulo('Gravedad:')} ${colors.valor(planeta.gravedad)}
${colors.subtitulo('Temperatura:')} ${colors.valor(planeta.temperaturaMedia)}
${planeta.composicionAtmosferica ? 
  `${colors.subtitulo('Atmósfera:')} ${colors.dato(
    Array.isArray(planeta.composicionAtmosferica) ? 
      planeta.composicionAtmosferica.join(', ') : 
      planeta.composicionAtmosferica
  )}` : ''}
`.trim();

  
  console.log(
    colors.separador(
      cowsay.say({
        text: mensaje,
        f: 'tux',      
        wrap: false,
        width: 80
      })
    )
  );
  
  console.log(colors.separador('―'.repeat(40))); 
});