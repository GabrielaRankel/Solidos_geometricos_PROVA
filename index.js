const Cone = require('./models/Cone')
const Cilindro = require('./models/Cilindro')

const cone = new Cone(2,2)

const areaBase = cone.calcularAreaBase()
const areaLateral = cone.calcularAreaLateral()
const areaTotal = cone.calcularAreaTotal()
const volume = cone.calcularVolume()
console.log(`Área base = ${areaBase.toFixed(3)}`)
console.log(`Área Latera = ${areaLateral.toFixed(2)}`)
console.log(`Área Total = ${areaTotal.toFixed(2)}`)
console.log(`Volume = ${volume.toFixed(2)}`)


const cilindro = new Cilindro(2,2)

const areaBase1 = cilindro.calcularAreaBase()
const areaLateral1 = cilindro.calcularAreaLateral()
const areaTotal1 = cilindro.calcularAreaTotal()
const volume1 = cilindro.calcularVolume()
console.log(`Área base CI = ${areaBase1.toFixed(3)}`)
console.log(`Área Latera CI = ${areaLateral1.toFixed(2)}`)
console.log(`Área Total CI = ${areaTotal1.toFixed(2)}`)
console.log(`Volume CI = ${volume1.toFixed(2)}`)