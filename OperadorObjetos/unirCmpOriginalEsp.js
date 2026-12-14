/***
 * Une dos objetos donde las propiedades del objDominador 
 * sera sobre-escrito por objDenominador
 * @objDominador objeto que sera sobre-escrito
 * @objDenominador objeto que sobre-escribira las propiedades del objeto con las suyas
 ***/
exports.unirOriginalSobrEscritura = (objDominador, objDenominador) => {
    const result = { ...objDominador }
    for (const [component, fields] of Object.entries(objDenominador || {})) {
        result[component] = { ...(result[component] || {}), ...(fields || {}) }
    }
    return result
}
