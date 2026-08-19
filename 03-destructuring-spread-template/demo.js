// 1) Destructuring de objeto
const persona = { nombre: "Ana", edad: 30, ciudad: "Bogotá" };
const { nombre, ciudad } = persona;
console.log("destructuring objeto ->", nombre, ciudad);

// 2) Destructuring de array + rest
const numeros = [10, 20, 30, 40, 50];
const [primero, ...resto] = numeros;
console.log("destructuring array  ->", primero, resto);

// 3) Spread para copiar sin mutar
const productoOriginal = { nombre: "Mouse", precio: 20 };
const productoActualizado = { ...productoOriginal, precio: 25 };
console.log("original             ->", productoOriginal);
console.log("actualizado          ->", productoActualizado);

// 4) Template literals
function formatearProducto(nombre, precio) {
  return `${nombre} cuesta $${precio}`;
}
console.log("template literal     ->", formatearProducto("Mouse", 20));

// 5) Destructuring anidado
const usuario = { nombre: "Carlos", direccion: { calle: "Calle 10", ciudad: "Medellín" } };
const {
  nombre: nombreUsuario,
  direccion: { calle, ciudad: ciudadUsuario },
} = usuario;
console.log("destructuring anidado ->", nombreUsuario, calle, ciudadUsuario);
