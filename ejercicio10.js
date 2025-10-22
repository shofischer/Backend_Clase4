/*Ejercicio 10: ¡Haz un respaldo de tus metas!
Consigna:
Nunca está de más guardar una copia de seguridad. Escribe un programa
que copie el contenido de metas.json en un archivo llamado
respaldo_metas.json.
 Pista: Usa el método fs.copyFile para copiar archivos de manera
sencilla.
*/

//paso 1 importar el modulo fs
const fs = require('fs');

//paso 2 copiar el archivo metas.json a respaldo_metas.json
fs.copyFile('metas.json', 'respaldo_metas.json', (err) => {
  if (err) {
    console.error('Error al copiar el archivo:', err);
    return;
  }
  console.log('Respaldo creado exitosamente: respaldo_metas.json');
}); 