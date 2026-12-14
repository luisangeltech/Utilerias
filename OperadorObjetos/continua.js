function continua(componentes) {
  if (!componentes || typeof componentes !== 'object' || Array.isArray(componentes)) {
    throw new TypeError('componentes debe ser un objeto.')
  }

  for (const component of Object.values(componentes)) {
    if (!component || typeof component !== 'object' || Array.isArray(component)) continue

    for (const field of Object.keys(component).filter(name => !/\d{3}$/.test(name))) {
      if (typeof component[field] !== 'string' || !/<CONTINUA>\s*$/i.test(component[field])) continue

      let sequence = 2
      let nextField = `${field}${String(sequence).padStart(3, '0')}`
      while (typeof component[nextField] === 'string' && /^\s*<CONTINUA>/i.test(component[nextField])) {
        component[field] = component[field].replace(/<CONTINUA>\s*$/i, '')
          + component[nextField].replace(/^\s*<CONTINUA>/i, '')
        delete component[nextField]
        sequence += 1
        nextField = `${field}${String(sequence).padStart(3, '0')}`
      }
      component[field] = component[field].replace(/<CONTINUA>\s*$/i, '')
    }

    for (const field of Object.keys(component)) {
      if (/\d{3}$/.test(field)) delete component[field]
    }
  }

  return componentes
}

module.exports.continua = continua
