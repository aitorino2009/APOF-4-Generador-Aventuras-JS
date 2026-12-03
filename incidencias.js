import { crearGenerador } from "./generacion.js";

const salida = document.getElementById("ticket-salida");
const boton = document.getElementById("btn-generar");
const selector = document.getElementById("categoria");
const prioridad = document.getElementById("ticket-prioridad");
const categoria = document.getElementById("ticket-categoria");
const estado = document.getElementById("estado");

function mostrarTicket(ticket) {
  salida.textContent = ticket.texto;
  prioridad.textContent = ticket.prioridad;
  prioridad.dataset.prioridad = ticket.prioridad;
  categoria.textContent = ticket.categoria;
}

try {
  const generar = crearGenerador();
  function generarIncidencia() {
    try {
      const ticket = generar(selector.value);
      mostrarTicket(ticket);
      estado.textContent = "";
      console.log(ticket.texto);
    } catch (error) {
      estado.textContent = "No se pudo generar la incidencia. Inténtalo de nuevo.";
      console.error(error);
    }
  }
  boton.addEventListener("click", generarIncidencia);
  generarIncidencia();
} catch (error) {
  salida.textContent = "No se pudo iniciar el generador.";
  boton.disabled = true;
  console.error(error);
}
