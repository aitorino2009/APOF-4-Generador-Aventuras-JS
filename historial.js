export const LIMITE_HISTORIAL = 5;

export function crearHistorial() {
  let tickets = [];
  return {
    agregar(ticket) {
      tickets = [ticket, ...tickets].slice(0, LIMITE_HISTORIAL);
    },
    listar() {
      return [...tickets];
    },
    limpiar() {
      tickets = [];
    }
  };
}
