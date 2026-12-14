module.exports.verify = function verify(values) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) return {}

  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => Boolean(value))
  )
}


// let verifys = function verifyCombinations(array, unique) {
//     return (function(){
//         'use strict';
//         return main(array, unique);
//         function main(array) {
//             console.log('array')
            
            
//         }
//     })();
// }

// console.log(funcion.getParameterNames(verifys))


//Usage
// const { verify } = require('../Validaciones/verifyReturn')

// let frm = ''
// let dlg = 'dlg1'
// let vis = ''
// console.log('-----------------------')
// console.log(verify({frm, dlg, vis}))
// console.log('-----------------------')
