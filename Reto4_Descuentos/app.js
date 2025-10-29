// Reto 4: Calculadora de Descuentos
// Autor: Camila Gómez
// Descripción: Calcula el precio final de varios productos con descuento y muestra el total.

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


// función para hacer preguntas por consola
function preguntar(pregunta) {
  return new Promise(resolve => rl.question(pregunta, respuesta => resolve(respuesta)));
}

async function main() {
  console.log("Calculadora de Descuentos\n");

  const productos = [];
  let total = 0;

  while (true) {
   // pedir nombre del producto
    const nombre = (await preguntar('Ingrese el nombre del producto (o "FIN" para terminar): ')).trim();

    if (nombre.toUpperCase() === "FIN") {
      break;
    }

   // pedir precio
    let precio;
    while (true) {
      precio = await preguntar(`Precio original de ${nombre}: `);
      precio = precio.trim();
      if (!isNaN(precio) && parseFloat(precio) > 0) {
        precio = parseFloat(precio);
        break;
      }
      console.log("Ingresa un precio válido (número positivo).");
    }

     // pedir descuento
    let descuento;
    while (true) {
      descuento = await preguntar(`Descuento (%) para ${nombre}: `);
      descuento = descuento.trim();
      if (!isNaN(descuento) && parseFloat(descuento) >= 0 && parseFloat(descuento) <= 100) {
        descuento = parseFloat(descuento);
        break;
      }
      console.log("El descuento debe estar entre 0 y 100.");
    }

   // calcular precio final
    const precioFinal = precio - (precio * (descuento / 100));
    total += precioFinal;
    productos.push({ nombre, precio, descuento, precioFinal });

    console.log(`Precio final de ${nombre}: $${precioFinal.toFixed(2)}\n`);
  }

   // mostrar resumen final
  if (productos.length > 0) {
    console.log("\n Resumen de compra:");
    productos.forEach(p => {
      console.log(`${p.nombre}: $${p.precio} - ${p.descuento}% = $${p.precioFinal.toFixed(2)}`);
    });
    console.log(`\n Total a pagar: $${total.toFixed(2)}`);
  } else {
    console.log("\nNo se ingresaron productos.");
  }

  rl.close();
}

main();
