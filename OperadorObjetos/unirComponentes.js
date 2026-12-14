const { continua } = require('./continua')

function unifica(original, especial, nombreArchivo = '') {
  if (!original || typeof original !== 'object' || Array.isArray(original)) {
    throw new TypeError('original debe ser un objeto.')
  }
  if (!especial || typeof especial !== 'object' || Array.isArray(especial)) {
    throw new TypeError('especial debe ser un objeto.')
  }

  const resultado = Object.fromEntries(
    Object.entries(original).map(([name, fields]) => [name, { ...(fields || {}) }])
  )

  for (const [componentPath, specialFields] of Object.entries(especial)) {
    const componentName = componentPath.split(/[\\/]/).filter(Boolean).at(-1)
    if (!componentName || !specialFields || typeof specialFields !== 'object') continue

    resultado[componentName] = {
      ...(resultado[componentName] || {}),
      ...specialFields,
    }
    continua({ [componentName]: resultado[componentName] })

    for (const [field, value] of Object.entries(resultado[componentName])) {
      if (typeof value === 'string') {
        const normalized = value.replace(/<BR>$/i, '')
        if (normalized.includes('<BR>')) resultado[componentName][field] = normalized.split('<BR>')
        else resultado[componentName][field] = normalized
      }
    }
  }

  const dialog = resultado.Dialogo
  if (dialog && typeof dialog === 'object') {
    const changes = dialog['ListaAcciones.Cambios']
    if (Array.isArray(changes) && changes.length) {
      const actions = Array.isArray(dialog.ListaAcciones) ? dialog.ListaAcciones : []
      dialog.ListaAcciones = actions.concat(
        changes.map(change => String(change).split('<TAB>')[1] ?? String(change))
      )
      delete dialog['ListaAcciones.Cambios']
    }
    if (Array.isArray(dialog.ListaAcciones)) {
      dialog.ListaAcciones = [...new Set(dialog.ListaAcciones)]
    }
  }

  return resultado
}

module.exports.unifica = unifica
