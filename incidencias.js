import { crearGenerador } from "./generacion.js";
import { crearHistorial, LIMITE_HISTORIAL } from "./historial.js";
import { copiarTexto } from "./portapapeles.js";

const salida = document.getElementById("ticket-salida");
const boton = document.getElementById("btn-generar");
const selector = document.getElementById("categoria");
const prioridad = document.getElementById("ticket-prioridad");
const categoria = document.getElementById("ticket-categoria");
const estado = document.getElementById("estado");

const historial = crearHistorial();
const lista = document.getElementById("historial");
const vacio = document.getElementById("historial-vacio");
const contador = document.getElementById("contador-historial");
const limpiar = document.getElementById("btn-limpiar");
const copiarActual = document.getElementById("btn-copiar");
let ticketActual = null;

async function copiarTicket(ticket) {
  try {
    await copiarTexto(ticket.texto);
    estado.textContent = "Ticket copiado al portapapeles.";
  } catch (error) {
    estado.textContent = "No se pudo copiar. Selecciona el texto y cópialo manualmente.";
    console.warn(error);
  }
}

copiarActual.addEventListener("click", () => {
  if (ticketActual) return copiarTicket(ticketActual);
});

function crearEntrada(ticket) {
  const entrada = document.createElement("li");
  entrada.className = "entrada";
  const meta = document.createElement("div");
  meta.className = "entrada-meta";
  const categoria = document.createElement("span");
  categoria.textContent = ticket.categoria;
  const prioridad = document.createElement("span");
  prioridad.className = "prioridad";
  prioridad.dataset.prioridad = ticket.prioridad;
  prioridad.textContent = ticket.prioridad;
  const texto = document.createElement("p");
  texto.textContent = ticket.texto;
  meta.append(categoria, prioridad);
  const copiar = document.createElement("button");
  copiar.type = "button";
  copiar.className = "secundario";
  copiar.textContent = "Copiar ticket";
  copiar.setAttribute("aria-label", "Copiar ticket de " + ticket.categoria + " de prioridad " + ticket.prioridad);
  copiar.addEventListener("click", () => copiarTicket(ticket));
  entrada.append(meta, texto, copiar);
  return entrada;
}

function renderizarHistorial() {
  const tickets = historial.listar();
  lista.replaceChildren(...tickets.map(crearEntrada));
  vacio.hidden = tickets.length > 0;
  contador.textContent = tickets.length + " / " + LIMITE_HISTORIAL;
  limpiar.disabled = tickets.length === 0;
}

limpiar.addEventListener("click", () => {
  historial.limpiar();
  renderizarHistorial();
  estado.textContent = "Historial limpiado.";
  boton.focus();
});

function mostrarTicket(ticket) {
  ticketActual = ticket;
  copiarActual.disabled = false;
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
      historial.agregar(ticket);
      renderizarHistorial();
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
