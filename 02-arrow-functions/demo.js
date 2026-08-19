// 1) Arrow function con return implícito
const multiplicar = (a, b) => a * b;
console.log("multiplicar ->", multiplicar(4, 5));

// 2) Parámetro por defecto
const saludar = (nombre, saludo = "Hola") => `${saludo} ${nombre}`;
console.log("saludar ->", saludar("Ana"));
console.log("saludar ->", saludar("Ana", "Buen día"));

// 3) Rest parameters
const sumarTodos = (...numeros) => numeros.reduce((sum, n) => sum + n, 0);
console.log("sumarTodos ->", sumarTodos(1, 2, 3, 4));

// 4) this: function tradicional vs arrow function
function TimerConBug() {
  this.segundos = 0;
  this.intervalo = setInterval(function () {
    this.segundos++; // this NO apunta al Timer acá
  }, 500);
}

function TimerCorregido() {
  this.segundos = 0;
  this.intervalo = setInterval(() => {
    this.segundos++; // la arrow function hereda el this del Timer
  }, 500);
}

const conBug = new TimerConBug();
const corregido = new TimerCorregido();

setTimeout(() => {
  console.log("con bug      ->", conBug.segundos);
  console.log("corregido    ->", corregido.segundos);
  clearInterval(conBug.intervalo);
  clearInterval(corregido.intervalo);
}, 1700);
