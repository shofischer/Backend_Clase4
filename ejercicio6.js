/*Ejercicio 6: Tu lista de metas
Consigna:
Es momento de planear tus metas. Crea un archivo llamado metas.json
con una lista vacía al principio. Luego, agrega metas como: “Aprender
Node.js” y “Viajar a Japón”. Guarda la lista actualizada en el archivo.
 Pista: Usa fs.writeFile para crear el archivo y agregar elementos a la
lista.
*/

//paso 1 importar el modulo fs
const fs = require('fs');

//crear el archivo metas.json con una lista vacía

const metasIniciales = [];
fs.writeFileSync('metas.json', JSON.stringify(metasIniciales, null, 2));
console.log("Archivo metas.json creado con una lista vacía.");

//paso 2 agregar metas a la lista
const metasNuevas = ["Aprender Node.js", "Viajar a Japón", "entender lo que explica la profe Ali en clase"];
fs.writeFileSync('metas.json', JSON.stringify(metasNuevas, null, 2));
console.log("Metas agregadas al archivo metas.json.");
// Asegurarte de que todo está correcto.
fs.readFile('metas.json', 'utf-8', (err, data) => {
  if (err) {    
    console.error("Error al leer el archivo:", err);
    return;
  }
  const metasLeidas = JSON.parse(data);
  console.log("Metas leídas del archivo metas.json:", metasLeidas);
});