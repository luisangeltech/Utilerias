exports.unirCamposConsecutivosComponente = contenidoArchivo => {
  if (typeof contenidoArchivo !== 'string') {
    throw new TypeError('contenidoArchivo debe ser una cadena.')
  }

  const newline = contenidoArchivo.includes('\r\n') ? '\r\n' : '\n'
  const lines = contenidoArchivo.split(/\r?\n/)
  const fieldsBySection = new Map()
  const result = []

  for (const line of lines) {
    if (/^\s*\[[^\]]+\]/.test(line)) fieldsBySection.clear()
    const field = line.match(/^(\s*)([^=\r\n]+?)(\d{3})?=(.*)$/)

    if (!field) {
      result.push(line)
      continue
    }

    const [, prefix, rawFieldName, sequence = '', value] = field
    const fieldName = rawFieldName.trim()
    if (sequence) {
      const baseIndex = fieldsBySection.get(fieldName)
      const baseLine = baseIndex === undefined ? undefined : result[baseIndex]
      const baseField = baseLine?.match(/^(\s*[^=]+?=)(.*)$/)
      if (baseField && /<CONTINUA>\s*$/i.test(baseField[2]) && /^\s*<CONTINUA>/i.test(value)) {
        result[baseIndex] = `${baseField[1]}${baseField[2].replace(/<CONTINUA>\s*$/i, '')}`
          + value.replace(/^\s*<CONTINUA>/i, '')
        continue
      }
      result.push(line)
      continue
    }

    fieldsBySection.set(fieldName, result.length)
    result.push(`${prefix}${fieldName}=${value}`)
  }

  return result.join(newline)
}
