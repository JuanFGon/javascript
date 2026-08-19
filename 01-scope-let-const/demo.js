// 1) El bug clásico de var en un loop
function contadorConBug() {
  for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log("var  ->", i), 100);
  }
}
contadorConBug();

// 2) La solución: let crea una i nueva en cada vuelta
function contadorCorregido() {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log("let  ->", i), 150);
  }
}
contadorCorregido();

// 3) const protege la referencia, no el contenido
const letras = ["a", "b", "c"];
const conD = [...letras, "d"];
console.log("spread ->", conD);

// 4) Block scope: "bloque" no existe fuera del if
function probarBlockScope(condicion) {
  if (condicion) {
    let bloque = "hola";
  }
  try {
    console.log(bloque);
  } catch (error) {
    console.log("fuera del bloque ->", error.message);
  }
}
probarBlockScope(true);
