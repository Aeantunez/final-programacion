// Enunciado 1 - Pulsaciones para escribir una palabra en un teclado telefónico (teclas 2 a 9)

// Cada tecla tiene un grupo fijo de letras, como en el teclado de referencia.
const TECLADO = {
  2: 'abc',
  3: 'def',
  4: 'ghi',
  5: 'jkl',
  6: 'mno',
  7: 'pqrs',
  8: 'tuv',
  9: 'wxyz',
};

// Armamos un mapa letra -> { tecla, veces } una sola vez, para buscar cada letra en O(1).
// Ej: 'c' -> { tecla: '2', veces: 3 }
const MAPA_LETRAS = {};
for (const [tecla, letras] of Object.entries(TECLADO)) {
  letras.split('').forEach((letra, posicion) => {
    MAPA_LETRAS[letra] = { tecla, veces: posicion + 1 };
  });
}

/**
 * Calcula la secuencia de teclas y el total de pulsaciones para una palabra.
 * - Acepta mayúsculas (se pasan a minúscula).
 * - Las letras repetidas se procesan cada vez que aparecen.
 * - Si aparece un carácter que no está en el teclado (número, símbolo, ñ, espacio) lanza un error.
 */
function calcularPulsaciones(palabra) {
  if (typeof palabra !== 'string' || palabra.trim() === '') {
    throw new Error('Debe ingresar una palabra');
  }

  const detalle = [];
  let total = 0;

  for (const caracter of palabra.toLowerCase()) {
    const info = MAPA_LETRAS[caracter];
    if (!info) {
      throw new Error(`Carácter no válido: "${caracter}"`);
    }
    const teclas = info.tecla.repeat(info.veces); // 'r' -> '777'
    detalle.push({ letra: caracter.toUpperCase(), teclas });
    total += info.veces;
  }

  return {
    detalle,
    secuencia: detalle.map((d) => d.teclas).join(' - '),
    total,
  };
}

function mostrarResultado(palabra) {
  const { detalle, secuencia, total } = calcularPulsaciones(palabra);
  console.log(`Palabra: ${palabra.toUpperCase()}`);
  detalle.forEach((d) => console.log(`  ${d.letra} = ${d.teclas}`));
  console.log(`Secuencia: ${secuencia}`);
  console.log(`Total de pulsaciones: ${total}\n`);
}

module.exports = { calcularPulsaciones, mostrarResultado };

// Uso por consola: node teclado.js PERRO
if (require.main === module) {
  const palabras = process.argv.slice(2);
  if (palabras.length === 0) palabras.push('PERRO');
  for (const p of palabras) {
    try {
      mostrarResultado(p);
    } catch (e) {
      console.error(`Error con "${p}": ${e.message}\n`);
    }
  }
}
