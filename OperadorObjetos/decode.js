exports.decode = texto => {
  if (typeof texto !== 'string') throw new TypeError('texto debe ser una cadena.')

  const objeto = {}
  let componenteActual = null

  for (const linea of texto.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const encabezado = linea.match(/^\s*\[([^\]\r\n]+)\]\s*$/)
    if (encabezado) {
      componenteActual = encabezado[1].trim()
      if (!Object.hasOwn(objeto, componenteActual)) objeto[componenteActual] = {}
      continue
    }

    if (!componenteActual || /^\s*(?:;|#|$)/.test(linea)) continue
    const separador = linea.indexOf('=')
    if (separador < 0) continue

    const campo = linea.slice(0, separador).trim()
    if (!campo) continue
    objeto[componenteActual][campo] = linea.slice(separador + 1).trim()
  }

  return objeto
}
