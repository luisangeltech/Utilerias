const path = require('path')
const roots = require('../Archivos/carpetas')
const rootIntelisis5000 = roots.rootIntelisis5000
const rootIntelisis3000 = roots.rootIntelisis3000
exports.archivoDLGMAVI5000 = path.join(rootIntelisis5000, 'Reportes MAVI', 'MenuPrincipal_DLG_MAVI.esp')

exports.archivoMenuPrincipal5000 = path.join(rootIntelisis5000, 'Codigo Original', 'MenuPrincipal.dlg')

exports.archivoDLGMAVI3000 = path.join(rootIntelisis3000, 'Reportes MAVI', 'MenuPrincipal_DLG_MAVI.esp')

exports.archivoMenuPrincipal3000 = path.join(rootIntelisis3000, 'Codigo Original', 'MenuPrincipal.dlg')

exports.archivoVariables5000 = path.join(rootIntelisis5000, 'Variables.esp')
exports.archivoVariablesOriginal5000 = path.join(rootIntelisis5000, 'Codigo Original', 'Variables.cfg')

                             
exports.carpetaReportesMAVI5000 = path.join(rootIntelisis5000, 'Reportes MAVI') + path.sep
exports.carpetaReportesMAVI3000 = path.join(rootIntelisis3000, 'Reportes MAVI') + path.sep
exports.carpetaCodigoOriginal5000 = path.join(rootIntelisis5000, 'Codigo Original') + path.sep

exports.carpeta = 'Archivos\\'
exports.carpetaTesting = 'Testing\\'
exports.carpetaPrueba = 'Archivos5000\\'
exports.carpetaPruebaCodigoOriginal = 'Archivos5000CodigoOriginal\\'
exports.carpetaPruebaArchivosDLG5000 = 'ArchivosDLG5000\\'
