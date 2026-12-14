const fieldGroups = require('../Archivos/arregloCamposIntelisis')

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

exports.extraerOrdenarCampos = contenidoArchivo => {
  if (typeof contenidoArchivo !== 'string') {
    throw new TypeError('contenidoArchivo debe ser una cadena.')
  }

  const fields = [...new Set([
    ...fieldGroups.arregloCampos,
    ...fieldGroups.camposFrm,
    ...fieldGroups.camposTbl,
    ...fieldGroups.camposVisYRep,
  ])]
  const lines = contenidoArchivo.split(/\r?\n/)
  const campoConDigito = []
  const campoSinDigito = []
  const contenidoOrdenado = []

  for (const field of fields) {
    const escapedField = escapeRegExp(field)
    const numbered = new RegExp(`^${escapedField}(\\d{3})=(.*)$`, 'i')
    const numberedLines = lines
      .map(line => ({ line, match: line.match(numbered) }))
      .filter(entry => entry.match)
      .sort((left, right) => Number(left.match[1]) - Number(right.match[1]))

    if (!numberedLines.length) continue

    const baseLine = lines.find(line => new RegExp(`^${escapedField}=`, 'i').test(line))
    const fieldLines = [...(baseLine ? [baseLine] : []), ...numberedLines.map(entry => entry.line)]
    campoConDigito.push(new RegExp(`^${escapedField}\\d{3}=.*`, 'gim'))
    campoSinDigito.push(new RegExp(`^${escapedField}=.*`, 'gim'))
    contenidoOrdenado.push(fieldLines.join('\n'))
  }

  return { campoConDigito, campoSinDigito, contenidoOrdenado }
}
