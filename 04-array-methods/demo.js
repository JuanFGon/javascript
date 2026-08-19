const productos = [
  { nombre: "Mouse", precio: 20, stock: 5 },
  { nombre: "Teclado", precio: 45, stock: 0 },
  { nombre: "Monitor", precio: 150, stock: 3 },
  { nombre: "Webcam", precio: 30, stock: 8 },
];

// map: transforma cada elemento
const nombres = productos.map((p) => p.nombre);
console.log("map           ->", nombres);

// filter: se queda con lo que cumple la condición
const disponibles = productos.filter((p) => p.stock > 0);
console.log("filter        ->", disponibles.map((p) => p.nombre));

// reduce: junta todo en un solo resultado
const valorInventario = productos.reduce((sum, p) => sum + p.precio * p.stock, 0);
console.log("reduce        ->", valorInventario);

// find: devuelve el primero que cumple, o undefined
const productoCaro = productos.find((p) => p.precio > 100);
console.log("find          ->", productoCaro.nombre);

// encadenado: filter + map
const disponiblesMayus = productos
  .filter((p) => p.stock > 0)
  .map((p) => p.nombre.toUpperCase());
console.log("filter + map  ->", disponiblesMayus);
