function verificarFila(fila){

    let valida = true

    fila.forEach(function(num, i){

        for(let j = i + 1; j < fila.length; j++){
            if(num === fila[j]){
                valida = false
            }
        }

    })

    return valida
}

//Pruebas
console.log("Sudoku válido:",
verificarFila([5,3,4,6,7,8,9,1,2]))

console.log("Sudoku inválido:",
verificarFila([5,3,5,6,7,8,9,1,2]))