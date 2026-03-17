function mejorJugador(jugadores){

    let mejor = ""
    let mayor = 0

    jugadores.forEach(function(jugador){

        let suma = 0

        jugador.puntos.forEach(function(punto){
            suma += punto
        })

        if(suma > mayor){
            mayor = suma
            mejor = jugador.nombre
        }

    })

    console.log("Mejor jugador:", mejor, "con", mayor, "puntos")
}

//Prueba
mejorJugador([
{nombre:"Carlos", puntos:[10,20,30]},
{nombre:"Maria", puntos:[15,25,10]}
])