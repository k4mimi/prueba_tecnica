// Reto: Analítica de Bonos
// Autor: Camila Gómez
// Descripción: Calcula el balance de puntos por usuario y cuenta filas inválidas.


const fs = require("fs");

//  obtiene el nombre del archivo desde la consola
const args = process.argv.slice(2);
let fileArg = args.find(arg => arg.startsWith("--file="));

if (!fileArg) {
  console.error("Debes indicar el archivo con --file=nombre.csv");
  process.exit(1);
}

const filePath = fileArg.split("=")[1];

//  lee el archivo csv
let data;
try {
  data = fs.readFileSync(filePath, "utf8");
} catch (error) {
  console.error("No se pudo leer el archivo:", error.message);
  process.exit(1);
}

//  separa las líneas y procesa datos 
const lines = data.trim().split("\n");
lines.shift(); 

let balances = {}; 
let invalidRows = 0;

for (let line of lines) {
  const [user_id, type, pointsStr] = line.split(",");
  const points = parseInt(pointsStr);

  // valida reglas
  if (!user_id || (type !== "EARN" && type !== "REDEEM") || isNaN(points) || points <= 0) {
    invalidRows++;
    continue;
  }

  if (!balances[user_id]) balances[user_id] = 0;

  if (type === "EARN") balances[user_id] += points;
  else if (type === "REDEEM") balances[user_id] -= points;
}

// muestra resultados
console.log("Balance final por usuario:");
for (let user in balances) {
  console.log(`${user}: ${balances[user]} puntos`);
}

console.log("\n Filas inválidas:", invalidRows);

//  bonus: mostrar top 1
let topUser = Object.entries(balances).sort((a, b) => b[1] - a[1])[0];
if (topUser) {
  console.log(`\n Usuario con mayor balance: ${topUser[0]} (${topUser[1]} puntos)`);
}