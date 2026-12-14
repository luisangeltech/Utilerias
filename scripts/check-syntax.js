const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')

const ignoredDirectories = new Set(['.git', 'node_modules', 'coverage'])

function findJavaScriptFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      return ignoredDirectories.has(entry.name) ? [] : findJavaScriptFiles(entryPath)
    }
    return entry.isFile() && entry.name.endsWith('.js') ? [entryPath] : []
  })
}

const files = findJavaScriptFiles(path.resolve(__dirname, '..'))
let failed = false

for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' })
  if (result.status !== 0) {
    failed = true
    process.stderr.write(`${path.relative(process.cwd(), file)}\n${result.stderr}`)
  }
}

if (failed) process.exitCode = 1
else console.log(`Sintaxis correcta en ${files.length} archivos JavaScript.`)
