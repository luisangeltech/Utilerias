// ejemplo: var lista = listarArchivos(carpeta,['.esp'])
const fs = require('fs')
const path = require('path')

/***
 * Función que extrae los archivos de una carpeta filtrando por extensión
 * @carpeta ruta del directorio a examinar: 'c:\usuario\archivos'
 * @extenciones extensiones a filtrar: ['.frm'] o '.frm'
 ***/
exports.listarArchivos = (carpeta, extenciones) => {
  return fs.readdirSync(carpeta, { withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => entry.name)
    .filter(file => {
      if (extenciones === undefined || extenciones === null || extenciones === '') return true
      const extensions = Array.isArray(extenciones) ? extenciones : [extenciones]
      return extensions.some(extension => {
        const normalized = extension.startsWith('.') ? extension.toLowerCase() : `.${extension.toLowerCase()}`
        return path.extname(file).toLowerCase() === normalized
      })
    })
}
