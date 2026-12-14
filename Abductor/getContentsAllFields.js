const { applyRules } = require('../Reglas/applyRules')
const { deleteObjEmpty } = require('../OperadorObjetos/deleteEmptyObj')

function getContentsAllFields (field, obj) {
    if (!obj || typeof obj !== 'object') return ''
    let content = ''

    for (const component of Object.values(obj)) {
        if (component?.[field] && applyRules(field, component)) {
            content += `${component[field]}\n`
        }
    }

    if (content) {
        return content
    }
}

function getFields (fields, obj) {
    if (!obj || typeof obj !== 'object') return {}
    const allowedFields = new Set(fields || [])
    //Aplicar las reglas para mandar los cambios que si aplican
    for (const [componentName, component] of Object.entries(obj)) {
        if (!component || typeof component !== 'object') {
            delete obj[componentName]
            continue
        }
        if (allowedFields.size) {
            for (const fieldName of Object.keys(component)) {
                if (!allowedFields.has(fieldName)) delete component[fieldName]
            }
        }
    }

    return deleteObjEmpty(obj)
}

module.exports.getContentsAllFields = getContentsAllFields
module.exports.getFields = getFields
