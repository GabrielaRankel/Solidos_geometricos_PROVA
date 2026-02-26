const Cone = require('../models/Cone')

describe('Testes da Versão 1.0.0 - Solidos Geométricos', ()=>{
    test('Teste Unitario da Área da Base', ()=>{
        //Area Base = Pi * raio * raio
        const cone = new Cone(2,2)
        const resultado = 12.566
        expect(cone.calcularAreaBase()).toBeCloseTo(resultado, 3) // tem que ser o valor do resultado com 3 casas
    })
    test('Teste Unitario do calculo da Geratriz', ()=>{
        const cone = new Cone(2,2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBeCloseTo(resultado, 3) 
    })
    test('Teste Unitario da Área lateral', ()=>{
        const cone = new Cone(2,2)
        const resultado = 17.772
        expect(cone.calcularAreaLateral()).toBeCloseTo(resultado, 3) 
    })
    test('Teste Unitario da Área Total', ()=>{
        const cone = new Cone(2,2)
        const resultado = 30.338
        expect(cone.calcularAreaTotal()).toBeCloseTo(resultado, 3) 
    })
    test('Teste Unitario do Volume', ()=>{
        const cone = new Cone(2,2)
        const resultado = 8.378
        expect(cone.calcularVolume()).toBeCloseTo(resultado, 3) 
    })
})