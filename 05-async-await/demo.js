const usuariosDB = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Carlos" },
];

// Promise manual: simula una llamada a una API con setTimeout
function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = usuariosDB.find((u) => u.id === id);
      usuario ? resolve(usuario) : reject(new Error("Usuario no encontrado"));
    }, 500);
  });
}

// async/await + try/catch
async function obtenerUsuario(id) {
  try {
    return await buscarUsuario(id);
  } catch (error) {
    console.log("error ->", error.message);
  }
}

// encadenar await sobre otra función async
async function saludarUsuario(id) {
  const usuario = await obtenerUsuario(id);
  return usuario ? `Hola, ${usuario.nombre}!` : "Usuario no encontrado";
}

(async () => {
  console.log("usuario 1  ->", await obtenerUsuario(1));
  console.log("usuario 99 ->", await obtenerUsuario(99));

  // Promise.all: pide varias promesas en paralelo
  const ambos = await Promise.all([buscarUsuario(1), buscarUsuario(2)]);
  console.log("Promise.all ->", ambos);

  console.log("saludo 1   ->", await saludarUsuario(1));
  console.log("saludo 99  ->", await saludarUsuario(99));
})();
