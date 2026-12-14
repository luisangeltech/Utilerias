function applyRuleExpresion(obj) {
    return obj?.TipoAccion === 'Expresion'
}

function applyRules (field, obj) {
    switch (field) {
        case 'Expresion': {
            return applyRuleExpresion(obj)
        }
        default: return true
    }
}

module.exports.applyRules = applyRules
