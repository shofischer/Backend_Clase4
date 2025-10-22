//paso 1 importar el módulo fs
const fs = require('fs');

//paso 2 configuramos una variable que contiene los datos a escribir
const datos = 'Hola, este es un texto de ejemplo para escribir en un archivo.';

//paso 3 usar el método writeFile para escribir en un archivo
fs.writeFile('archivoEjemplo.txt', datos, (err) => {
    if (err) {
        console.error('Error al escribir el archivo:', err);
    } else {
        console.log('Archivo escrito exitosamente.');
    }   
});

//if (!err) {
//    console.log('Archivo escrito exitosamente.');
//} else {
//    throw err;
//    console.error('Error al escribir el archivo:', err);
//}