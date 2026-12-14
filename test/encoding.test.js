const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const { recodificarArchivo, detectarCodificacion } = require('../Codificacion/procesadorCodificacion')
const { extraerContenidoRecodificado } = require('../Codificacion/contenidoRecodificado')

test('detecta y lee codificación UTF-8 sin cambiar el archivo fuente', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'utilerias-encoding-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const file = path.join(directory, 'texto.txt')
  const content = 'Información de prueba: áéíóú'
  fs.writeFileSync(file, content, 'utf8')
  const original = fs.readFileSync(file)

  assert.equal(typeof detectarCodificacion(file), 'string')
  assert.equal(recodificarArchivo(file, 'utf8'), content)
  assert.equal(extraerContenidoRecodificado(file), content)
  assert.deepEqual(fs.readFileSync(file), original)
})

test('usa UTF-8 como valor seguro para un archivo vacío', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'utilerias-empty-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const file = path.join(directory, 'empty.txt')
  fs.writeFileSync(file, '')
  assert.match(detectarCodificacion(file), /utf-?8/i)
  assert.equal(recodificarArchivo(file), '')
  assert.equal(extraerContenidoRecodificado(file), '')
})
