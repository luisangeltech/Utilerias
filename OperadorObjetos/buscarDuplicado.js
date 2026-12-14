/***
 * Función que busca los duplicados de un arreglo
 * @arreglo contiene valores que probablemente sean duplicados
 ***/
exports.buscarDuplicado = arreglo => {
    if (!Array.isArray(arreglo)) throw new TypeError('arreglo debe ser un arreglo.')
    const counts = new Map()
    for (const item of arreglo) counts.set(item, (counts.get(item) || 0) + 1)
    return [...counts].filter(([, count]) => count > 1).map(([item]) => item)
}

