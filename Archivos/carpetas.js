const path = require('path')

function configuredRoot(environmentVariable, fallbackDirectory) {
  const configuredPath = process.env[environmentVariable]
  return `${path.resolve(configuredPath || path.join(process.cwd(), 'data', fallbackDirectory))}${path.sep}`
}

const rootIntelisis3000 = configuredRoot('INTELISIS_ROOT_3000', 'intelisis3000')
const rootIntelisis5000 = configuredRoot('INTELISIS_ROOT_5000', 'intelisis5000')

exports.rootIntelisis3000 = rootIntelisis3000
exports.rootIntelisis5000 = rootIntelisis5000
exports.carpetaCodigoOriginal5000 = path.join(rootIntelisis5000, 'Codigo Original') + path.sep
exports.carpetaCodigoOriginal3000 = path.join(rootIntelisis3000, 'Codigo Original') + path.sep
exports.archivos = path.resolve(process.cwd(), 'Archivos')
exports.carpetaTesting = path.resolve(process.cwd(), 'Testing') + path.sep
