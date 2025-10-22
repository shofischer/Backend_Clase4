/*Ejercicio 2: Descubre tu perfil
Consigna:
Es hora de revisar tu perfil digital. Lee el archivo perfil.json que creaste
en el ejercicio anterior y muestra la información en la consola para
asegurarte de que todo está correcto.
 Pista: Utiliza fs.readFile con la codificación 'utf-8' para obtener el
contenido del archivo como texto legible.*/

//paso 1 importar el modulo fs
const fs = require('fs');
//leer el archivo perfil.json
const data = fs.readFileSync('perfil.json', 'utf-8');
//convertir el contenido del archivo de texto a un objeto JSON  
const perfil = JSON.parse(data);
//mostrar la información en la consola
console.log("Nombre:", perfil.nombre);
console.log("Edad:", perfil.edad);
console.log("Ciudad Favorita:", perfil.ciudadFavorita); 

/*codigo de la profesora

// Ejercicio 2: Descubre tu perfil
// Consigna: Es hora de revisar tu perfil digital.
// Lee el archivo perfil.json que creaste en el ejercicio 
// anterior y muestra la información en la consola para 
// asegurarte de que todo está correcto.
// Pista: Utiliza fs.readFile con la codificación 
// 'utf-8' para obtener el contenido del archivo como texto legible.
// Paso 1: Importar el módulo 'fs'
const fs = require('fs');
// Paso 2: Usamos el método readFile para leer el contenido de un archivo
fs.readFile('perfil.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error al leer el archivo:', err);
        return;
    }
    // Paso 3: Mostrar la información del perfil en la consola
    console.log('Contenido del archivo perfil.json:');
    console.log(data);
});*/