/*** Carpetas con las que se opera ***/

const path = require('path')
const roots = require('./carpetas')
const rootIntelisis3000 = roots.rootIntelisis3000
const rootIntelisis5000 = roots.rootIntelisis5000

let jsonCarpetas = {
  archivoDLGMAVI3100: path.join(rootIntelisis3000, 'Reportes MAVI', 'MenuPrincipal_DLG_MAVI.esp'),
  archivoMenuPrincipal5000: path.join(rootIntelisis5000, 'Codigo Original', 'MenuPrincipal.dlg'),
  archivoDLGMAVI5000: path.join(rootIntelisis5000, 'Reportes MAVI', 'MenuPrincipal_DLG_MAVI.esp'),
  archivoMenuPrincipal3100: path.join(rootIntelisis3000, 'Codigo Original', 'MenuPrincipal.dlg'),
  carpetaCodigoOriginal5000: path.join(rootIntelisis5000, 'Codigo Original') + path.sep,
  carpetaCodigoOriginal3000: path.join(rootIntelisis3000, 'Codigo Original') + path.sep,
  archivos: path.resolve(process.cwd(), 'Archivos'),
  carpetaTesting: path.resolve(process.cwd(), 'Testing') + path.sep
}

exports.carpetas = jsonCarpetas
