const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const filters = require('../OperadoresArchivos/filtrarArchivos')
const { listarArchivos } = require('../OperadoresArchivos/listarArchivos')
const { obtenerArchivos } = require('../OperadoresArchivos/leerCarpeta')
const { leerCarpetaFiltrada } = require('../OperadoresArchivos/readDirOnlyFile')
const fileOperations = require('../OperadoresArchivos/procesadorArchivos')
const { eliminarArchivoVacio } = require('../OperadoresArchivos/eliminarArchivoVacio')

function createTemporaryDirectory(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'utilerias-test-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  return directory
}

test('los filtros aceptan extensiones múltiples, puntos opcionales y mayúsculas', t => {
  const directory = createTemporaryDirectory(t)
  const files = ['vista.VIS', 'datos.sql', 'notas.txt'].map(name => path.join(directory, name))
  assert.deepEqual(filters.filtrarExtensionManual(files, ['.vis', 'sql']), files.slice(0, 2))
  assert.deepEqual(filters.filtrarExtensionManual(files), files)
  assert.deepEqual(filters.filtrarExtension(['a.SQL', 'b.exe', 'c.DLG']), ['a.SQL', 'c.DLG'])
})

test('filtrarExtensionManualIsFile ignora carpetas y rutas inexistentes', t => {
  const directory = createTemporaryDirectory(t)
  const file = path.join(directory, 'one.frm')
  const childDirectory = path.join(directory, 'nested.frm')
  fs.writeFileSync(file, 'content')
  fs.mkdirSync(childDirectory)
  const missing = path.join(directory, 'missing.frm')
  assert.deepEqual(
    filters.filtrarExtensionManualIsFile([file, childDirectory, missing], '.frm'),
    [file]
  )
})

test('listarArchivos devuelve solo archivos y permite omitir el filtro', t => {
  const directory = createTemporaryDirectory(t)
  fs.writeFileSync(path.join(directory, 'a.frm'), '')
  fs.writeFileSync(path.join(directory, 'b.SQL'), '')
  fs.mkdirSync(path.join(directory, 'folder'))
  assert.deepEqual(listarArchivos(directory).sort(), ['a.frm', 'b.SQL'])
  assert.deepEqual(listarArchivos(directory, '.sql'), ['b.SQL'])
})

test('obtenerArchivos recorre subcarpetas y leerCarpetaFiltrada lista solo archivos directos', async t => {
  const directory = createTemporaryDirectory(t)
  const nested = path.join(directory, 'nested')
  fs.mkdirSync(nested)
  fs.writeFileSync(path.join(directory, 'root.frm'), '')
  fs.writeFileSync(path.join(directory, 'root.txt'), '')
  fs.writeFileSync(path.join(nested, 'nested.frm'), '')

  assert.deepEqual(
    (await obtenerArchivos(directory)).sort(),
    [path.join(directory, 'root.frm'), path.join(directory, 'root.txt'), path.join(nested, 'nested.frm')].sort()
  )
  assert.deepEqual(await leerCarpetaFiltrada(directory, '.frm'), [path.join(directory, 'root.frm')])
})

test('las operaciones de archivo crean carpetas de destino y agregan contenido', t => {
  const directory = createTemporaryDirectory(t)
  const file = path.join(directory, 'nested', 'output.txt')
  fileOperations.crearArchivo(file, 'uno')
  fileOperations.agregarArchivo(file, ' dos')
  assert.equal(fileOperations.leerArchivo(file).toString(), 'uno dos')
})

test('eliminarArchivoVacio borra solo los archivos vacíos', t => {
  const directory = createTemporaryDirectory(t)
  const emptyFile = path.join(directory, 'empty.txt')
  const usedFile = path.join(directory, 'used.txt')
  fs.writeFileSync(emptyFile, '')
  fs.writeFileSync(usedFile, 'contenido')
  assert.equal(eliminarArchivoVacio('', emptyFile), true)
  assert.equal(fs.existsSync(emptyFile), false)
  assert.equal(eliminarArchivoVacio('contenido', usedFile), false)
  assert.equal(fs.existsSync(usedFile), true)
})
