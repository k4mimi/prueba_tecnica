// Reto 3: Calculadora de Nómina
// Autor: Camila Gómez
// Descripción: Calcula el salario neto después de deducciones y bonificaciones.

const readline = require("readline");


// interfaz para leer y escribir en la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// función para hacer preguntas por consola
function preguntar(pregunta) {
  return new Promise(resolve => rl.question(pregunta, respuesta => resolve(respuesta)));
}

async function main() {
  console.log("Calculadora de nómina\n");

  // pedir nombre del empleado
  const nombre = await preguntar("Nombre del empleado: ");

// pedir salario base
  let base;
  while (true) {
    base = await preguntar("Salario base mensual: ");
    base = base.trim();
    if (!isNaN(base) && parseFloat(base) > 0) {
      base = parseFloat(base);
      break;
    }
    console.log("Ingresa un salario válido (número positivo).");
  }

    // pedir deducción
  let deduccion;
  while (true) {
    deduccion = await preguntar("Porcentaje de deducción (salud + pensión): ");
    deduccion = deduccion.trim();
    if (!isNaN(deduccion) && parseFloat(deduccion) >= 0 && parseFloat(deduccion) <= 100) {
      deduccion = parseFloat(deduccion);
      break;
    }
    console.log("Ingresa un porcentaje válido entre 0 y 100.");
  }

  // pedir bonificación (opcional)
  let bonificacion = await preguntar("Porcentaje de bonificación (opcional, presiona Enter si no aplica): ");
  bonificacion = bonificacion.trim();
  if (bonificacion === "") {
    bonificacion = 0;
  } else {
    while (isNaN(bonificacion) || parseFloat(bonificacion) < 0 || parseFloat(bonificacion) > 100) {
      console.log("Ingresa un porcentaje válido entre 0 y 100 o deja vacío.");
      bonificacion = await preguntar("Porcentaje de bonificación: ");
      bonificacion = bonificacion.trim();
      if (bonificacion === "") {
        bonificacion = 0;
        break;
      }
    }
    bonificacion = parseFloat(bonificacion);
  }

  // calcular salario neto
  const salarioNeto = base - (base * (deduccion / 100)) + (base * (bonificacion / 100));

 // mostrar resultado
  console.log("\n Resultado de la Nómina:");
  console.log(`Empleado: ${nombre}`);
  console.log(`Salario base: $${base.toFixed(2)}`);
  console.log(`Deducción: ${deduccion}%`);
  console.log(`Bonificación: ${bonificacion}%`);
  console.log(`Salario neto: $${salarioNeto.toFixed(2)}`);

  rl.close();
}

main();
