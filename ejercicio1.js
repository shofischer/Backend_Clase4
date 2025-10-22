/*Ejercicio 1: ¡Crea tu perfil digital!
Consigna:
Imagina que acabas de unirte a una red social donde puedes crear tu
perfil digital básico. Tu misión es:
1. Crear un archivo llamado perfil.json.
2. Dentro de este archivo, guarda información sobre ti: nombre, edad
y tu ciudad favorita.
3. Usa el módulo fs para escribir este archivo desde Node.js.
 Pista: Utiliza JSON.stringify para convertir tu información en un
formato que pueda guardarse en el archivo.Hola, este es un texto de ejemplo para escribir en un archivo.*/

//paso 1 importar el modulo fs
const fs = require('fs');


//configurar una variable que contiene los datos a escribir en el archivo perfil.json

const perfil = {
  nombre: "Sofia Fischer",
  edad: 37,
  ciudadFavorita: "Tibilisi"
};

//crear el archivo perfil.json
fs.writeFileSync('perfil.json', JSON.stringify(perfil));
console.log("Archivo perfil.json creado con éxito.");
// Asegurarte de que todo está correcto.
fs.readFile('perfil.json', 'utf-8', (err, data) => {
  if (err) {    
    console.error("Error al leer el archivo:", err);
    return;
  }
  console.log("Contenido del archivo perfil.json:");
  console.log(data);
});

/*asegurarte de que todo está correcto. Pista: Utiliza fs.writeFile para crear el archivo y
fs.readFile para leerlo y mostrar su contenido en la consola.*/

