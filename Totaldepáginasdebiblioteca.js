function totalPaginas(biblioteca){

    let total = 0

    biblioteca.libros.forEach(function(libro){
        total += libro.paginas
    })

    return total
}

//Prueba
console.log("Total páginas:",
totalPaginas({
nombre:"Biblioteca",
libros:[
{titulo:"JavaScript", paginas:300},
{titulo:"Python", paginas:250}
]
}))