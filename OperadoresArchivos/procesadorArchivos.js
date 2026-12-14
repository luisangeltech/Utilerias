const fs = require('fs')
const path = require('path')

function ensureParentDirectory(filePath) {
    fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true })
}

/*** 
 * Crea un archivo en caso de que no exista
 * de forma contrarea, agregara el contenido al final
 * del contenido original del archivo existente
 * ***/
exports.agregarArchivo = (archivo, texto) => {
    ensureParentDirectory(archivo)
    fs.appendFileSync(archivo, texto, {flag:'as'})
}

/*** Crea un arhivo de forma sincrona ***/
exports.crearArchivo = (archivo, texto) => {
    ensureParentDirectory(archivo)
    fs.writeFileSync(archivo, texto)
}

/*** Lee un archivo de forma sincrona */
exports.leerArchivo = (archivo) => {
    return fs.readFileSync(archivo)
}

