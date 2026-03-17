function calcularIVA(precios){

    return precios.map(function(precio){
        return precio + (precio * 0.19)
    })
}

//Prueba
console.log("Precios con IVA:",
calcularIVA([100,200,300]))