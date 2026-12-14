const path = require('path')
const fs = require('fs')
/*** 
 * Función para filtrar los archivos
 * @archivos Arreglo contenedor de las rutas de los archivos
 ***/
const DEFAULT_EXTENSIONS = ['.sql', '.vis', '.frm', '.esp', '.tbl', '.rep', '.dlg']

function normalizeExtensions(extensions) {
  if (extensions === undefined || extensions === null || extensions === '') return null
  const list = Array.isArray(extensions) ? extensions : [extensions]
  if (!list.every(extension => typeof extension === 'string')) {
    throw new TypeError('Las extensiones deben ser cadenas o un arreglo de cadenas.')
  }
  return list.map(extension => {
    const normalized = extension.startsWith('.') ? extension : `.${extension}`
    return normalized.toLowerCase()
  })
}

function filterByExtension(files, extensions) {
  const normalized = normalizeExtensions(extensions)
  if (normalized === null) return [...files]
  return files.filter(file => normalized.includes(path.extname(file).toLowerCase()))
}

const filtrarExtension = archivos => filterByExtension(archivos, DEFAULT_EXTENSIONS)

/*** 
 * Función para filtrar los archivos
 * @archivos Arreglo contenedor de las rutas de los archivos
 ***/
const filtrarExtensionManual = (archivos, extenciones) => filterByExtension(archivos, extenciones)

const filtrarExtensionManualIsFile = (archivos, extenciones) => {
  return filterByExtension(archivos, extenciones).filter(archivo => {
    try {
      return fs.statSync(archivo).isFile()
    } catch {
      return false
    }
  })
}

module.exports.filtrarExtensionManual = filtrarExtensionManual
module.exports.filtrarExtension = filtrarExtension
module.exports.filtrarExtensionManualIsFile = filtrarExtensionManualIsFile
