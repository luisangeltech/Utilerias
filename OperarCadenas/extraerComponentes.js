exports.extraerComponentes = contenidoArchivo => {
  if (typeof contenidoArchivo !== 'string') {
    throw new TypeError('contenidoArchivo debe ser una cadena.')
  }

  return Array.from(contenidoArchivo.matchAll(/^\[([^\]\r\n]+)\]\s*$/gm), match => match[1].trim())
}
