
// Paso 1: Importar el módulo 'fs'
const fs = require('fs');

// Paso 2: Usamos el método readFile para leer el contenido de un archivo
// argmento 1: nombre del archivo
// argumento 2: codificación del archivo
// argumento 3: función callback que maneja el resultado de la lectura del archivo
// parámetro err: maneja errores
// parámetro data: contiene el contenido del archivo leído
// otra ruta './a/archivoEjemplo.txt'
// ruta absoluta 'C:/ruta/a/archivoEjemplo.txt'
// ruta relativa 'archivoEjemplo.txt' (archivo en el mismo directorio) local


fs.readFile('../archivoEjemplo.txt', 'utf8', function(err, data) {
    if (!err) {
        console.log('Contenido del archivo leído exitosamente:');
        console.log(data);
    } else {
        console.error('Error al leer el archivo:', err);
        //throw err; // Lanza un error si ocurre algún problema
        console.log('Contenido del archivo:');
    }
});



