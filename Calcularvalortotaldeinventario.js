function valorInventario(productos){

    let total = 0

    productos.forEach(function(producto){
        total += producto.precio * producto.stock
    })

    return total
}

//Prueba
console.log("Total inventario:",
valorInventario([
{nombre:"Laptop", precio:2000, stock:5},
{nombre:"Mouse", precio:50, stock:10}
]))