/*Ejercicio 9: Filtra tus metas completas
Consigna:
Supongamos que cada meta tiene un estado: “completa” o “pendiente”.
Filtra las metas que ya completaste y muéstralas en la consola.
 Pista: Modifica las metas para que sean objetos con un atributo
estado. Usa el método filter para obtener las completas.*/

//paso 1 importar el modulo fs
const fs = require('fs');
const path = require('path');

// paso 2 leer el archivo metas.json
const metasPath = path.join(__dirname, 'metas.json');

fs.readFile(metasPath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error al leer el archivo:', err);
    return;
  }

  let metas;
  try {
    metas = JSON.parse(data);
  } catch (e) {
    console.error('JSON inválido en metas.json:', e);
    return;
  }

  if (!Array.isArray(metas)) {
    console.error('El archivo metas.json debe contener un array.');
    return;
  }

  // Convertir cada entrada a un objeto con { descripcion, estado }
  // - Si la entrada es un string: { descripcion: string, estado: 'pendiente' }
  // - Si la entrada es un objeto: preservamos sus propiedades y asignamos estado 'pendiente' si falta
  const metasConEstado = metas.map(item => {
    if (typeof item === 'string') {
      return { descripcion: item, estado: 'pendiente' };
    }

    if (item && typeof item === 'object') {
      const descripcion = item.descripcion || item.texto || '';
      const estado = (typeof item.estado === 'string' && item.estado) ? item.estado : 'pendiente';
      return { ...item, descripcion, estado };
    }

    // Caso improbable: convertir a string y marcar pendiente
    return { descripcion: String(item), estado: 'pendiente' };
  });

  // Guardar el archivo actualizado
  fs.writeFile(metasPath, JSON.stringify(metasConEstado, null, 2), 'utf8', writeErr => {
    if (writeErr) {
      console.error('Error al escribir metas.json:', writeErr);
      return;
    }

    // Filtrar y mostrar las metas completas
    const metasCompletas = metasConEstado.filter(m => m.estado === 'completa');
    console.log('Metas completas:', metasCompletas);
    console.log(`Se actualizaron ${metasConEstado.length} metas en metas.json`);
  });
});
/* agregar funcion para cumplir metas en el archivo metas.json*/

function cumplirMeta(descripcionMeta) {
  fs.readFile(metasPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error al leer el archivo:', err);
      return;
    }
    let metas;
    try {
      metas = JSON.parse(data); 
    } catch (e) {
      console.error('JSON inválido en metas.json:', e);
      return;
    }

    if (!Array.isArray(metas)) {
      console.error('El archivo metas.json debe contener un array.');
      return;
    }

    // Buscar la meta por descripción y marcarla como completa
    const meta = metas.find(m => m.descripcion === descripcionMeta);
    if (meta) {
      meta.estado = 'completa';
      console.log(`Meta cumplida: ${descripcionMeta}`);
    } else {
      console.log(`Meta no encontrada: ${descripcionMeta}`);
    }

    // Guardar el archivo actualizado
    fs.writeFile(metasPath, JSON.stringify(metas, null, 2), 'utf8', writeErr => {
      if (writeErr) {
        console.error('Error al escribir metas.json:', writeErr);
        return;
      }
      console.log(`Se actualizaron ${metas.length} metas en metas.json`);
    });
  });
}
/*cumplir la meta de viajar a japon, porque ya la cumpli */
const metasACumplir = [,
  "Viajar a Japón"
];
// Cumplir las metas
metasACumplir.forEach(cumplirMeta);
// mostrar metas.json actualizadas
fs.readFile(metasPath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error al leer el archivo:', err);
    return;
  }
  const metasActualizadas = JSON.parse(data);
  console.log('Metas actualizadas:', metasActualizadas);
});