import { crearGenerador } from "./generacion.js";

const salida = document.getElementById("ticket-salida");
const boton = document.getElementById("btn-generar");
try {
  const generar = crearGenerador();
  function generarIncidencia() {
    const ticket = generar();
    salida.textContent = ticket.texto;
    console.log(ticket.texto);
  }
  boton.addEventListener("click", generarIncidencia);
  generarIncidencia();
} catch (error) {
  salida.textContent = "No se pudo iniciar el generador.";
  boton.disabled = true;
  console.error(error);
}
