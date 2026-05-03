// 1. Callback
function saludar(nombre, callback) {
  console.log("Hola " + nombre);
  callback();
}
saludar("Sebitas", () => console.log("Callback ejecutado"));

// 2. Promesa
let promesa = new Promise((resolve, reject) => {
  let exito = true;
  if (exito) resolve("Promesa cumplida");
  else reject("Error en la promesa");
});
promesa.then(msg => console.log(msg)).catch(err => console.log(err));

// 3. Async/Await
async function ejemploAsync() {
  let resultado = await promesa;
  console.log("Async/Await:", resultado);
}
ejemploAsync();
