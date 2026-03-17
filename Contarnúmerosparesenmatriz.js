function contarPares(matriz){

    let contador = 0

    for(let i = 0; i < matriz.length; i++){
        for(let j = 0; j < matriz[i].length; j++){
            if(matriz[i][j] % 2 === 0){
                contador++
            }
        }
    }

    return contador
}

//Prueba
console.log("Cantidad de pares:",
contarPares([
[1,2,3],
[4,5,6]
]))