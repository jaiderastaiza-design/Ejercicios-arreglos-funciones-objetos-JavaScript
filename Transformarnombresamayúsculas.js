function nombresMayusculas(arreglo){

    return arreglo.map(function(persona){
        return { nombre: persona.nombre.toUpperCase() }
    })
}

//Prueba
console.log("Nombres en mayúsculas:",
nombresMayusculas([
{nombre:"ana"},
{nombre:"luis"},
{nombre:"carlos"}
]))