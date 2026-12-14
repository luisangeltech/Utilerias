function validarParametrosVacios(...values) {
  const parameters = values.length === 1 && Array.isArray(values[0]) ? values[0] : values
  return parameters.some(value => value === '' || value === null || value === undefined)
}

module.exports.validarParametrosVacios = validarParametrosVacios
