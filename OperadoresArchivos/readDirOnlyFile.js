const { promisify } = require('util')
const { resolve }   = require('path')
const fs = require('fs')
const readdir = promisify(fs.readdir)

const { filtrarExtensionManualIsFile } = require('./filtrarArchivos')

async function leerCarpetaFiltrada (rutaCarpeta, extension) {
    const archivos = await readdir(rutaCarpeta, { withFileTypes: true })
    const resultado = archivos.filter(archivo => archivo.isFile()).map(archivo => resolve(rutaCarpeta, archivo.name))
    const archivosFiltrados = await Promise.all(filtrarExtensionManualIsFile(resultado, extension))
    return archivosFiltrados.reduce((a, f) => a.concat(f), [])
}

module.exports.leerCarpetaFiltrada = leerCarpetaFiltrada
