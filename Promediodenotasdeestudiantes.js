function promedioEstudiantes(estudiantes){

    estudiantes.forEach(function(estudiante){

        let suma = 0

        estudiante.notas.forEach(function(nota){
            suma += nota
        })

        let promedio = suma / estudiante.notas.length

        console.log(estudiante.nombre + " - Promedio: " + promedio)
    })
}

//Prueba
promedioEstudiantes([
{nombre:"Ana", notas:[4,5,3]},
{nombre:"Luis", notas:[3,2,4]}
])