exports.unificarCamposConsecutivos = campos => {
  if (typeof campos !== 'string') throw new TypeError('campos debe ser una cadena.')
  const lines = campos.split(/\r?\n/)
  const merged = []

  for (const line of lines) {
    const previous = merged.at(-1)
    if (previous && /<CONTINUA>\s*$/i.test(previous) && /^[^=]+=\s*<CONTINUA>/i.test(line)) {
      merged[merged.length - 1] = previous.replace(/<CONTINUA>\s*$/i, '')
        + line.replace(/^[^=]+=\s*<CONTINUA>/i, '')
    } else {
      merged.push(line)
    }
  }
  return merged.join('\n')
}
