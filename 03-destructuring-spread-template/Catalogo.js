const productos = [
    { nombre: "Mouse",   precio: 20,  stock: 5 },
    { nombre: "Teclado", precio: 45,  stock: 0 },
    { nombre: "Monitor", precio: 150, stock: 3 },
    { nombre: "Webcam",  precio: 30,  stock: 8 },
];

function obtenerNombres(lista) {
    return lista.map((p) => p.nombre);
}
    function obtenerDisponibles(lista) {
        return lista.filter((p) => p.stock > 0);
    }

    function calcularValorInventario(lista) {
    return lista.reduce((sum,p) => sum + p.precio * p.stock, 0);
    }
function formatearProducto(producto) {
    const { nombre, precio, stock } = producto;
    return `${nombre} - Precio: $${precio} - Stock: ${stock} unidades`;
}
function agregarProducto(lista, nuevoProducto) {
    return [...lista, nuevoProducto];
}

function simularFetchProductos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productos.length > 0) {
                resolve(productos);
            } else {
                reject(new Error("No hay productos disponibles"));
            }
        }, 1000);
    });
}


async function main() {
    console.log("=== 5. obtenerNombres ===");
    console.log(obtenerNombres(productos));

    console.log("=== 3. obtenerDisponibles ===");
    console.log(obtenerDisponibles(productos));

    console.log("=== 4. calcularValorInventario ===");
    console.log(calcularValorInventario(productos));

    console.log("=== 2. formatearProducto ===");
    console.log(formatearProducto(productos[0]));
    console.log(formatearProducto(productos[2]));

    console.log("=== 1. agregarProducto ===");
    const nuevaLista = agregarProducto(productos, { nombre: "Auriculares", precio: 60, stock: 4 });
    console.log(nuevaLista.map((p) => p.nombre));
    console.log("Original intacto:", productos.map((p) => p.nombre));

    console.log("=== 6. simularFetchProductos ===");
    try {
        const resultado = await simularFetchProductos();
        console.log(resultado.map((p) => p.nombre));
    } catch (error) {
        console.log("Error:", error.message);
    }
}



main()