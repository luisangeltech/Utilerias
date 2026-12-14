const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const api = require('../')

test('el punto de entrada expone las áreas principales', () => {
  assert.deepEqual(Object.keys(api), [
    'archivos',
    'codificacion',
    'intelisis',
    'cadenas',
    'objetos',
    'regex',
    'validaciones',
    'reglas',
  ])
})

test('todos los módulos JavaScript de la biblioteca se pueden cargar', () => {
  const root = path.resolve(__dirname, '..')
  const ignored = new Set(['.git', 'node_modules', 'coverage', 'test', 'scripts'])

  function collect(directory) {
    return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
      const filePath = path.join(directory, entry.name)
      if (entry.isDirectory()) return ignored.has(entry.name) ? [] : collect(filePath)
      return entry.isFile() && entry.name.endsWith('.js') ? [filePath] : []
    })
  }

  for (const filePath of collect(root)) {
    assert.doesNotThrow(() => require(filePath), path.relative(root, filePath))
  }
})

test('decode procesa secciones INI, BOM, saltos CRLF y valores con igual', () => {
  const decoded = api.objetos.decode(
    '\uFEFF[Cliente.frm]\r\nNombre=Luis=Angel\r\n; comentario\r\n[Cliente.vis/Vista]\r\nSQL=SELECT 1'
  )

  assert.deepEqual(decoded, {
    'Cliente.frm': { Nombre: 'Luis=Angel' },
    'Cliente.vis/Vista': { SQL: 'SELECT 1' },
  })
  assert.deepEqual(api.objetos.decode(''), {})
})

test('extraerComponentes devuelve los encabezados en orden sin modificar el texto', () => {
  const source = '[Cliente.frm]\nNombre=Cliente\n[Cliente.vis/Vista]\nSQL=SELECT 1'
  assert.deepEqual(api.intelisis.componentes.extraerComponentes(source), [
    'Cliente.frm',
    'Cliente.vis/Vista',
  ])
  assert.throws(() => api.intelisis.componentes.extraerComponentes(null), TypeError)
})

test('verify conserva solo valores presentes y no evalúa claves como código', () => {
  const input = { frm: 'Cliente.frm', rep: '', tbl: null, vis: false, count: 0 }
  assert.deepEqual(api.validaciones.verify(input), { frm: 'Cliente.frm' })
  assert.deepEqual(input, { frm: 'Cliente.frm', rep: '', tbl: null, vis: false, count: 0 })
  assert.deepEqual(api.validaciones.verify([]), {})
})

test('mashUp genera combinaciones sin mutar el arreglo original', () => {
  const values = ['a', 'b']
  assert.deepEqual(api.cadenas.mashUp(values), ['a', 'a-b', 'b'])
  assert.deepEqual(values, ['a', 'b'])
  assert.deepEqual(api.cadenas.mashUp(['a', 'a', 'b'], true), ['a', 'a-b', 'b'])
  assert.throws(() => api.cadenas.mashUp('abc'), TypeError)
})

test('determinarStringOArreglo identifica arreglos, cadenas y otros valores', () => {
  assert.equal(api.validaciones.determinarStringOArreglo([]), 'arreglo')
  assert.equal(api.validaciones.determinarStringOArreglo(''), 'string')
  assert.equal(api.validaciones.determinarStringOArreglo({}), 'otro')
})

test('validarParametrosVacios acepta argumentos individuales o un arreglo', () => {
  const validate = api.validaciones.validarParametrosVacios
  assert.equal(validate('campo', 'valor'), false)
  assert.equal(validate(['campo', '']), true)
  assert.equal(validate('campo', undefined), true)
  assert.equal(validate(), false)
})

test('applyRules solo acepta acciones Expresion al extraer ese campo', () => {
  assert.equal(api.reglas.applyRules('Expresion', { TipoAccion: 'Expresion' }), true)
  assert.equal(api.reglas.applyRules('Expresion', { TipoAccion: 'Asignar' }), false)
  assert.equal(api.reglas.applyRules('SQL', { TipoAccion: 'Asignar' }), true)
})

test('getContentsAllFields y getFields filtran campos sin usar variables globales', () => {
  const components = {
    A: { TipoAccion: 'Expresion', Expresion: 'A=1', SQL: 'SELECT 1' },
    B: { TipoAccion: 'Asignar', Expresion: 'B=1', SQL: 'SELECT 2' },
    C: {},
  }
  assert.equal(api.intelisis.objetos, require('../Abductor/getObjsIntls'))
  const { getContentsAllFields, getFields } = require('../Abductor/getContentsAllFields')
  assert.equal(getContentsAllFields('Expresion', components), 'A=1\n')
  assert.deepEqual(getFields(['SQL'], components), {
    A: { SQL: 'SELECT 1' },
    B: { SQL: 'SELECT 2' },
  })
})

test('getObjsIntls extrae una referencia a forma', () => {
  assert.deepEqual(api.intelisis.objetos.getObjsIntls('Otraforma(<T>Cliente.frm<T>)'), {
    frm: 'Cliente.frm',
  })
})

test('getObjInClaveAccion traduce tipos de acción sin variables globales', () => {
  const values = { Menu: { TipoAccion: 'Formas', ClaveAccion: 'Cliente.frm' } }
  assert.deepEqual(api.intelisis.objetos.getObjInClaveAccion(values, 'Menu', 'TipoAccion'), {
    objIntls: { frm: 'Cliente.frm' },
  })
  assert.deepEqual(
    api.intelisis.objetos.getObjInClaveAccion({ Menu: { FormaPrevia: 'Cliente.frm' } }, 'Menu', 'FormaPrevia'),
    { frm: 'Cliente.frm' }
  )
})

test('getObjIntlsCmp coloca referencias de campos dentro del tipo de componente', () => {
  const source = { Menu: { FormaPrevia: 'Cliente.frm' } }
  const result = api.intelisis.objetos.getObjIntlsCmp(source, 'Menu', 'FormaPrevia')
  assert.equal(result, source)
  assert.deepEqual(source.Menu.FormaPrevia, { objIntls: { frm: 'Cliente.frm' } })
})

test('getObjsSQL obtiene tablas de una consulta simple', () => {
  assert.deepEqual(api.intelisis.sql.getObjsSQL('SELECT * FROM dbo.Articulo WITH (NOLOCK)'), {
    tb: 'dbo.Articulo',
  })
  assert.equal(api.intelisis.sql.getObjsSQL('SELECT 1'), undefined)
})

test('extraerAcceso devuelve solo la sección solicitada', () => {
  const text = '[MenuPrincipal.dlg]\nClave=Inicio\n[OtraForma.frm]\nClave=Otra'
  const section = require('../OperadorObjetos/extractor').extraerAcceso('MenuPrincipal.dlg', text)
  assert.match(section, /^\[MenuPrincipal\.dlg\]/)
  assert.doesNotMatch(section, /OtraForma/)
  assert.equal(require('../OperadorObjetos/extractor').extraerAcceso('Inexistente', text), '')
})

test('cmpInObj decodifica un componente directamente desde texto', () => {
  const { cmpInObj } = require('../Abductor/cmpInObj')
  assert.deepEqual(cmpInObj('Cliente', '[Cliente.frm]\nNombre=Luis'), {
    Nombre: 'Luis',
  })
})

test('extraerMonoCmpCampos obtiene solo los campos solicitados', () => {
  const { extraerMonoCmpCampos } = require('../OperadorObjetos/extractorCmpCampos')
  assert.deepEqual(
    extraerMonoCmpCampos(['Nombre'], ['Cliente'], '[Cliente.frm]\nNombre=Luis\nSQL=SELECT 1'),
    { Cliente: { Nombre: 'Luis' } }
  )
})

test('unirCamposConsecutivosComponente conserva cabeceras y une líneas continuadas', () => {
  const input = '[Forma]\nListaCampos=Uno<CONTINUA>\nListaCampos002=<CONTINUA>Dos'
  const output = api.cadenas.unirCamposConsecutivosComponente(input)
  assert.match(output, /ListaCampos=UnoDos/)
  assert.doesNotMatch(output, /ListaCampos002/)
})

test('extraerOrdenarCampos responde con listas vacías si no hay campos numerados', () => {
  assert.deepEqual(require('../OperarCadenas/ordenarCampos').extraerOrdenarCampos('[A]\nCampo=valor'), {
    campoConDigito: [],
    campoSinDigito: [],
    contenidoOrdenado: [],
  })
})

test('unirOriginalSobrEscritura prioriza el objeto de sobreescritura sin mutar entradas', () => {
  const original = { Menu: { Nombre: 'Base', Activo: 'S' } }
  const override = { Menu: { Nombre: 'Mavi' }, Vista: { SQL: 'SELECT 1' } }
  assert.deepEqual(api.objetos.unirOriginalSobrEscritura(original, override), {
    Menu: { Nombre: 'Mavi', Activo: 'S' },
    Vista: { SQL: 'SELECT 1' },
  })
  assert.deepEqual(original, { Menu: { Nombre: 'Base', Activo: 'S' } })
  assert.deepEqual(override, { Menu: { Nombre: 'Mavi' }, Vista: { SQL: 'SELECT 1' } })
})

test('unifica combina componentes y acciones sin escribir reportes ni cambiar las entradas', () => {
  const original = {
    'Menu.frm': { Nombre: 'Base' },
    Dialogo: { ListaAcciones: ['Inicio'] },
  }
  const special = {
    'Mavi/Menu.frm': { Nombre: 'Personalizado' },
    'Mavi/Reporte.rep': { SQL: 'SELECT 1<BR>FROM Tabla' },
    Dialogo: { 'ListaAcciones.Cambios': ['A<TAB>Guardar', 'B<TAB>Inicio'] },
  }
  assert.deepEqual(api.objetos.unifica(original, special, 'Menu.frm'), {
    'Menu.frm': { Nombre: 'Personalizado' },
    'Reporte.rep': { SQL: ['SELECT 1', 'FROM Tabla'] },
    Dialogo: { ListaAcciones: ['Inicio', 'Guardar'] },
  })
  assert.deepEqual(original.Dialogo.ListaAcciones, ['Inicio'])
  assert.deepEqual(special.Dialogo['ListaAcciones.Cambios'], ['A<TAB>Guardar', 'B<TAB>Inicio'])
})

test('continua une campos numerados sin añadir prototipos globales', () => {
  const input = {
    Vista: {
      SQL: 'SELECT <CONTINUA>',
      SQL002: '<CONTINUA>1<CONTINUA>',
      SQL003: '<CONTINUA>FROM Tabla',
      Valor001: 'sin continuación',
    },
  }
  const result = api.intelisis.unirContinuaciones.continua(input)
  assert.equal(result.Vista.SQL, 'SELECT 1FROM Tabla')
  assert.equal(Object.hasOwn(result.Vista, 'SQL002'), false)
  assert.equal(Object.hasOwn(Number.prototype, 'pad'), false)
})

test('buscarDuplicado conserva el tipo de los elementos', () => {
  assert.deepEqual(api.objetos.buscarDuplicado(['x', 1, '1', 'x', 1]), ['x', 1])
  assert.throws(() => api.objetos.buscarDuplicado('x'), TypeError)
})

test('eliminarDuplicado conserva el orden y camposConsecutivos evita duplicados', () => {
  assert.deepEqual(api.objetos.arregloSinDuplicado([{ a: 1 }, { a: 1 }, { a: 2 }]), [
    { a: 1 },
    { a: 2 },
  ])
  assert.deepEqual(api.objetos.camposConsecutivosIntlsSinDuplicado(['Campo=1', 'Campo002=2', 'Otro=3']), [
    'Campo=1',
    'Otro=3',
  ])
  assert.deepEqual(api.objetos.camposConsecutivosIntlsSinDuplicado([]), [])
})

test('deleteObjEmpty elimina objetos vacíos y deja intacto el resto', () => {
  const input = { empty: {}, filled: { value: 1 }, nullable: null }
  assert.equal(api.objetos.objIsEmpty({}), true)
  assert.equal(api.objetos.objIsEmpty(null), false)
  assert.deepEqual(api.objetos.deleteObjEmpty(input), { filled: { value: 1 }, nullable: null })
})

test('las rutas de Intelisis son configurables y no contienen rutas personales', () => {
  const filePath = require.resolve('../Archivos/carpetas')
  const oldValue = process.env.INTELISIS_ROOT_5000
  process.env.INTELISIS_ROOT_5000 = path.join(os.tmpdir(), 'intelisis-custom')
  delete require.cache[filePath]
  const configured = require('../Archivos/carpetas')
  assert.equal(configured.rootIntelisis5000, `${path.resolve(process.env.INTELISIS_ROOT_5000)}${path.sep}`)
  if (oldValue === undefined) delete process.env.INTELISIS_ROOT_5000
  else process.env.INTELISIS_ROOT_5000 = oldValue
  delete require.cache[filePath]
})
