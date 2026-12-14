function objIsEmpty (obj) {
    return obj !== null && typeof obj === 'object' && Object.keys(obj).length === 0
}

function deleteObjEmpty (obj) {
    if (!obj || typeof obj !== 'object') return obj
    for (const [key, value] of Object.entries(obj)) {
        if (objIsEmpty(value)) delete obj[key]
    }

    return obj
}

module.exports.objIsEmpty = objIsEmpty

module.exports.deleteObjEmpty = deleteObjEmpty
