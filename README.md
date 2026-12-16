# Utilerias Intelisis

Biblioteca CommonJS de funciones para procesar componentes Intelisis, texto, codificación, archivos y referencias SQL. Este repositorio conserva su historial original y añade una API de entrada, dependencias reproducibles, documentación y pruebas automatizadas.

## Tecnologías relevantes

- **Node.js `>=18`** (CommonJS) y runner nativo **`node --test`**
- **JavaScript** y **SQL / Componentes Intelisis**
- **iconv-lite `^0.5.2`** y **chardet `^0.8.0`** (detección, lectura y conversión de codificaciones)
- **Expresiones regulares** y utilidades de manipulación de objetos, cadenas y lotes de archivos

## Requisitos

- Node.js 18 o posterior.
- npm.

## Instalación y verificación

```bash
npm ci
npm run verify
```

`npm run check` comprueba la sintaxis de todos los archivos JavaScript. `npm test` ejecuta las pruebas con el runner integrado de Node.js.

## Uso

Importa el paquete completo desde `index.js` o carga un módulo específico para mantener compatibilidad con los imports históricos:

```js
const utilerias = require('./')

const componentes = utilerias.intelisis.componentes.extraerComponentes(
  '[Cliente.frm]\nNombre=Cliente\n[Cliente.vis/Vista]\nSQL=SELECT 1'
)

console.log(componentes)
```

La API está organizada por áreas:

| Área | Módulos incluidos |
| --- | --- |
| `archivos` | Lectura recursiva, filtrado, listado y operaciones de archivo. |
| `codificacion` | Detección, lectura y conversión de codificación. |
| `intelisis` | Análisis de componentes, campos, objetos y referencias SQL. |
| `cadenas` | Extracción, ordenamiento, combinación y reemplazo de texto. |
| `objetos` | Decodificación, combinación y eliminación de duplicados o elementos vacíos. |
| `regex` | Patrones y operaciones regulares usados por los módulos Intelisis. |
| `validaciones` | Validación de argumentos, tipos y resultados. |

Las constantes de rutas de Intelisis se pueden configurar con `INTELISIS_ROOT_3000` y `INTELISIS_ROOT_5000`. No es necesario que exista una instalación local de Intelisis para usar los módulos de análisis de texto.

## Estructura

- `Abductor/`: extracción de campos y dependencias Intelisis/SQL.
- `Archivos/`: campos conocidos y rutas configurables.
- `Codificacion/`: detección y conversión de codificación.
- `OperadoresArchivos/`: lectura, filtrado y escritura de archivos.
- `OperadorObjetos/`: decodificación y operaciones sobre objetos.
- `OperarCadenas/`: utilidades de texto y componentes.
- `RegEx/`, `Reglas/`, `Validaciones/`: patrones y lógica auxiliar.
- `test/`: pruebas de regresión.

## Compatibilidad

Se conservan las rutas de módulos históricos (`require('./OperarCadenas/...')`). Para código nuevo, usa los espacios de nombres de `index.js`. Las operaciones de escritura crean las carpetas de destino si hacen falta; las funciones de análisis no modifican sus entradas.
