// Reto 2: Sistema simple de calificaciones
// Autor: Camila Gómez
// Descripción: Calcula promedio, nota más alta y más baja, y cuenta aprobados y reprobados.

const readline = require("readline");

// interfaz para leer datos desde la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// función que hace una pregunta y espera la respuesta
function preguntar(pregunta) {
  return new Promise(resolve => {
    rl.question(pregunta, respuesta => resolve(respuesta));
  });
}

async function main() {
  console.log("Sistema de Calificaciones\n");

  // pedir la cantidad de estudiantes
  let cantidad;
  while (true) {
    cantidad = await preguntar("¿Cuántos estudiantes deseas ingresar? ");
    if (!isNaN(cantidad) && parseInt(cantidad) > 0) {
      cantidad = parseInt(cantidad);
      break;
    }
    console.log("Ingresa un número válido mayor que 0.\n");
  }

  const estudiantes = [];

  // pedir nombre y nota de cada estudiante
  for (let i = 0; i < cantidad; i++) {
    const nombre = await preguntar(`\nNombre del estudiante ${i + 1}: `);

    let nota;
    while (true) {
      nota = await preguntar(`Nota de ${nombre} (0 a 5): `);
      nota = nota.trim(); // elimina espacios

      // Validar que sea un número válido
      if (nota === "" || isNaN(nota)) {
        console.log("Ingresa un número válido.");
        continue;
      }

      nota = parseFloat(nota);
      if (nota < 0 || nota > 5) {
        console.log("La nota debe estar entre 0 y 5.");
        continue;
      }

      break; // si es válida, sale del bucle
    }

    estudiantes.push({ nombre, nota });
  }

   // cálculos 
  const totalNotas = estudiantes.reduce((acc, e) => acc + e.nota, 0);
  const promedio = totalNotas / estudiantes.length;

  const mayor = estudiantes.reduce((a, b) => (a.nota > b.nota ? a : b));
  const menor = estudiantes.reduce((a, b) => (a.nota < b.nota ? a : b));

  const aprobados = estudiantes.filter(e => e.nota >= 3).length;
  const reprobados = estudiantes.filter(e => e.nota < 3).length;

  // mostrar resultados
  console.log("\n Resultados:");
  console.log(`Promedio general: ${promedio.toFixed(2)}`);
  console.log(`Estudiante con mayor nota: ${mayor.nombre} (${mayor.nota})`);
  console.log(`Estudiante con menor nota: ${menor.nombre} (${menor.nota})`);
  console.log(`Aprobados: ${aprobados}`);
  console.log(`Reprobados: ${reprobados}`);

  rl.close();
}

main();
