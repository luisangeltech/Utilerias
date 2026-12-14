const regEx = require('../RegEx/jsonRgx')
// const fq = require('./procesadorArchivos')
// const procesadorObjetos = require('./procesadorObjetos')
// const carpetas = require('./carpetas')
// const extractorObjetos = require('./extractorObjetos')

exports.extraerAcceso =  function (acceso, texto) {
    if (typeof acceso !== 'string' || typeof texto !== 'string') {
        throw new TypeError('acceso y texto deben ser cadenas.')
    }
    const contenido = regEx.Borrar.clsComentariosIntls(`${texto}\n[`).replace(/^\uFEFF/, '')
    return regEx.Crear.extraerCmpPorNom(acceso).exec(contenido)?.[0] || ''
}
