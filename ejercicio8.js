/*Ejercicio 8: Cuenta tus metas
Consigna:
¿Sabes cuántas metas has establecido? Escribe un programa que lea tu
archivo metas.json y cuente cuántas metas tienes actualmente.
 Pista: Usa length para obtener la cantidad de elementos en la lista.*/

//paso 1 importar el modulo fs
const fs = require('fs');

//paso 2 leer el archivo metas.json
fs.readFile('metas.json', 'utf-8', (err, data) => {
  if (err) {
    console.error("Error al leer el archivo:", err);
    return;
  }
  const metas = JSON.parse(data);
  console.log("Tienes", metas.length, "metas establecidas.");
});
