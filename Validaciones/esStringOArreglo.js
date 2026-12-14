function determinarStringOArreglo(value) {
  if (Array.isArray(value)) return 'arreglo'
  if (typeof value === 'string') return 'string'
  return 'otro'
}

module.exports.determinarStringOArreglo = determinarStringOArreglo
