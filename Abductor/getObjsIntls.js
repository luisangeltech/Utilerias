const { verify } = require('../Validaciones/verifyReturn')

function applyRules (obj, field) {

   switch (field) {
        case 'ConFormaPrevia': {
            if (obj[field] == 'S') {

                return true
            }
            break
        }
   }
}

function getObjIntlsCmp (cutObj, cmp, field) {
    if (!cutObj?.[cmp]) return cutObj
    const target = { FormaPrevia: 'frm', AyudaForma: 'frm', AyudaVista: 'vis' }[field]
    if (target) assingObject(cutObj, cmp, field, target)
    return cutObj
   
}

function assingObject (cutObj, cmp, field, name) {
    const value = cutObj?.[cmp]?.[field]
    if (typeof value === 'string' && value) {
        cutObj[cmp][field] = { objIntls: { [name]: value } }
    }
}

function getObjInClaveAccion (getObj, cmp, field) {
    const component = getObj?.[cmp]
    if (!component) return undefined

    switch (field) {
        case 'TipoAccion': {

            let type = component[field]
            if (typeof type === 'string' && /Reporte/i.test(type)) {
                type = type.replace(/(?<=Reporte).*/i, '')
            }

            switch (type) {
                case 'Formas': {
                    return { objIntls: { frm: component.ClaveAccion } }
                }
                case 'Reporte': {
                    return { objIntls: { rep: component.ClaveAccion } }
                }
                case 'Dialogos': {
                    return { objIntls: { dlg: component.ClaveAccion } }
                }
                default: {
                    return type
                }
            }
        }
        case 'FormaPrevia':
        case 'AyudaForma':
        case 'AyudaVista': {
            const value = component[field]
            const target = field === 'AyudaVista' ? 'vis' : 'frm'
            return typeof value === 'string' && value ? { [target]: value } : undefined
        }
    }
}

function gerVar (text) {
    let variables = []

    if (/(?<=\bAsigna\b(\s+|)\().*?((?=\().*?\).*?|)*(?=\)((\s+|)<BR>|))/gi.test(text)) {

        text = text.match(/(?<=\bAsigna\b(\s+|)\().*?((?=\().*?\).*?|)*(?=\)((\s+|)<BR>|))/gi).join('\n')

        if (/(?<=^(\s+|))\w+([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+)(?=(\s+|),)|\b(mavi|dm\w+)([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+)/gim.test(text)) {
            variables.push(text.match(/(?<=^(\s+|))\w+([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+)(?=(\s+|),)|\b(mavi|dm\w+)([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+)/gim).join(','))
        }

        //console.log(text)
    }

    if (variables.length != 0) {
        return variables.join(',')
    }
}

function getDlg (text) {
    if (/(?<=\bDialogo\b(|\s+)\((|\s+)<t>(|\s+))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(|\s+)<t>(|\s+)\))/gi.test(text)) {
        return text.match(/(?<=\bDialogo\b(|\s+)\((|\s+)<t>(|\s+))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(|\s+)<t>(|\s+)\))/gi).join(',')
    }
}

function getFormas (text) {

    let formas = []
    // console.log(text)
    if (/(?<=\bOtraforma\b(\s+|)\((\s+|)<T>)[^]*?(?=<T>[^]*?\))/gi.test(text)) {
        text.match(/(?<=\bOtraforma\b(\s+|)\((\s+|)<T>)[^]*?(?=<T>[^]*?\))/gi).map(x => formas.push(x))
    }

    if (/(?<=\b(Actualizar|)Forma(|Modal)\b(\s+|)\((\s+|)<T>(\s+|))[^\s]*?(?=(\s+|)<T>(\s+|)\))/gi.test(text)) {
        text.match(/(?<=\b(Actualizar|)Forma(|Modal)\b(\s+|)\((\s+|)<T>(\s+|))[^\s]*?(?=(\s+|)<T>(\s+|)\))/gi).map(x => formas.push(x))
    }
    // console.log('formas')
    // console.log(formas)
    if (formas.length != 0) {
       
        return formas.join(',')
    } else {
        return false
    }
}

function getPlugIn (text) {
    if (/(?<=Ejecutar(\s+|)\((\s+|)<T>.*?\\(\s+|))\w+([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+|)(?=\.exe)/gi.test(text)) {
        return text.match(/(?<=Ejecutar(\s+|)\((\s+|)<T>.*?\\(\s+|))\w+([áñíóú]\w+|)+((\.\w+(|[áñíóú]\w+))+|)(?=\.exe)/gi).join(',')
    }
}


function getTbls (text) {
    if (/\w+tbl\b/gi.test(text)) {
       return  text.match(/\w+tbl\b/gi).join(',')
    }
}

function getRep (text) {
    if (/(?<=<T>)\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(\s+|)\w+\.\d+\.\d+\.\d+(\s+|)<T>)|(?<=asigna(\s+|)\((\s+|)mavi\.reporte.*?<T>(\s+|))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(\s+|)<T>(\s+|)\))|(?<=\b(Reporte(Pantalla|Impresora))\b(|\((\s+|)reporte.*?)(|\s+)\((|\s+)<t>(|\s+))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(|\s+)<t>(|\s+)(\)|.*?\)))/gi.test(text)) {
        return text.match(/(?<=<T>)\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(\s+|)\w+\.\d+\.\d+\.\d+(\s+|)<T>)|(?<=asigna(\s+|)\((\s+|)mavi\.reporte.*?<T>(\s+|))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(\s+|)<T>(\s+|)\))|(?<=\b(Reporte(Pantalla|Impresora))\b(|\((\s+|)reporte.*?)(|\s+)\((|\s+)<t>(|\s+))\w+(|[áñíóú]\w+)+(|(\.\w+(|[áñíóú]\w+))+)(?=(|\s+)<t>(|\s+)(\)|.*?\)))/gi).join(',')
    }
}

function getVista (text) {

    let vis = []

    if (/(?<=ActualizarVista(|\s+)\((|\s+)<T>(|\s+))[^\s]*?(?=(|\s+)<T>(|\s+)\))/gi.test(text)) {
        text.match(/(?<=ActualizarVista(|\s+)\((|\s+)<T>(|\s+))[^\s]*?(?=(|\s+)<T>(|\s+)\))/gi).map(x => vis.push(x))
    }

    if (/\w+vis\b(?=:\w+)|\w+vis\b/g.test(text)) {
        text.match(/\w+(?=:\w+)|\w+vis\b/g).map(x => vis.push(x))
    }

    if (vis.length != 0) {
        return vis.join(',')
    }
}

function verifiReturn (frm, rep, tbl, vis) {
    return verify({ frm, rep, tbl, vis })
}

function getObjsIntls(text) {

    let dlg = getDlg(text)
    let frm = getFormas(text)
    let plugin = getPlugIn(text)
    let rep = getRep(text)
    let tbl = getTbls(text)
    let vis = getVista(text)
    let variables = gerVar(text)

    const result = verify({ dlg, frm, plugin, rep, tbl, variables, vis })
    return Object.keys(result).length ? result : undefined
}

 module.exports.getObjsIntls = getObjsIntls
 module.exports.getObjInClaveAccion = getObjInClaveAccion
 module.exports.getObjIntlsCmp = getObjIntlsCmp
