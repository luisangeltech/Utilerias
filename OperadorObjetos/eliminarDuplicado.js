/*** 
 * Módulo que elimina los duplicados de un objeto
 * @arreglo arreglo con objetos duplicados
 ***/
const camposConsecutivosSinDuplicado = arreglo => {
    if (!Array.isArray(arreglo) || arreglo.length === 0) return []
    const fields = new Set()
    const result = []
    for (const line of arreglo) {
        const field = String(line).split('=', 1)[0].replace(/\d{3}$/, '')
        if (fields.has(field)) continue
        fields.add(field)
        result.push(line)
    }
    return result
}

const eliminarDuplicado = arreglo => {
    if (!Array.isArray(arreglo)) throw new TypeError('arreglo debe ser un arreglo.')
    const serialized = new Set()
    return arreglo.filter(value => {
        const key = JSON.stringify(value)
        if (serialized.has(key)) return false
        serialized.add(key)
        return true
    })
}

module.exports.arregloSinDuplicado = eliminarDuplicado
module.exports.camposConsecutivosIntlsSinDuplicado = camposConsecutivosSinDuplicado
