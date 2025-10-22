/*Ejercicio 4: ¿Existe tu perfil?
Consigna:
Antes de hacer cualquier cosa, asegúrate de que tu archivo perfil.json
existe. Si no existe, crea uno nuevo con un perfil básico.
 Pista: Usa fs.existsSync para verificar la existencia del archivo.
Ejercicio 5: ¡Despídete de tu perfil!
Consigna:
¿Quieres empezar de cero? Es momento de eliminar tu archivo perfil.json.
Verifica que el archivo existe antes de intentar borrarlo.
 Pista: Usa fs.*/

//paso 1 importar el modulo fs
const fs = require('fs');
const path = 'perfil.json';
//Ejercicio 4: verificar si el archivo perfil.json existe
if (fs.existsSync(path)) {
    console.log("El archivo perfil.json ya existe.");
} else {
    console.log("El archivo perfil.json no existe. Creando uno nuevo...");
    const perfil = {
        nombre: "Sofia Fischer",
        edad: 37,
        ciudadFavorita: "Tibilisi"
    };
    fs.writeFileSync(path, JSON.stringify(perfil, null, 2));
    console.log("Archivo perfil.json creado con éxito.");
}

// Ejercicio 5: eliminar el archivo perfil.json
if (fs.existsSync(path)) {
    fs.unlinkSync(path);
    console.log("Archivo perfil.json eliminado con éxito.");
} else {
    console.log("El archivo perfil.json no existe.");
}