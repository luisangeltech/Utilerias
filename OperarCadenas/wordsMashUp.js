module.exports.mashUp = function mashUp(values, unique = false) {
  if (!Array.isArray(values)) throw new TypeError('values debe ser un arreglo.')

  const items = unique ? [...new Set(values)] : [...values]
  const combinations = []

  function visit(start, current) {
    if (current.length) combinations.push(current.join('-'))
    for (let index = start; index < items.length; index += 1) {
      visit(index + 1, [...current, items[index]])
    }
  }

  visit(0, [])
  return combinations
}
