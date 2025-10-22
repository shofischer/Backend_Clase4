/*Ejercicio 7: Encuentra tu meta perdida
Consigna:
Revisa tu lista de metas en el archivo metas.json. Busca si una meta
específica, como “Viajar a Japón”, ya está incluida. Si no, agrégala.
 Pista: Usa fs.readFile para leer el archivo y un método como find para
buscar en la lista.*/

//paso 1 importar el modulo fs
const fs = require('fs');

//paso 2 leer el archivo metas.json
fs.readFile('metas.json', 'utf-8', (err, data) => {
  if (err) {
    console.error("Error al leer el archivo:", err);
    return;
  }

  //paso 3 buscar la meta en la lista
  const metas = JSON.parse(data);
  const metaBuscada = "Viajar a Japón";
  const metaEncontrada = metas.find(meta => meta === metaBuscada);

  if (metaEncontrada) {
    console.log("La meta ya está en la lista:", metaEncontrada);
  } else {
    console.log("La meta no está en la lista. Agregándola...");
    metas.push(metaBuscada);
    fs.writeFile('metas.json', JSON.stringify(metas, null, 2), (err) => {
      if (err) {
        console.error("Error al guardar el archivo:", err);
        return;
      }
      console.log("Meta agregada exitosamente.");
    });
  }
});