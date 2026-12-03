import { gramaticaIncidencias } from "./gramatica.js";

export const categorias = Object.freeze({
  todas: "inicio",
  hardware: "inicioHardware",
  red: "inicioRed",
  software: "inicioSoftware"
});

export function crearGenerador() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);
  if (aventura.grammarError) throw new Error("La gramática contiene referencias inválidas.");

  return function generarTicket(categoria = "todas") {
    if (!Object.hasOwn(categorias, categoria)) throw new RangeError("Categoría desconocida.");
    const texto = aventura.expandirGramatica(categorias[categoria]);
    const datos = /^\[(BAJA|MEDIA|ALTA|CRÍTICA)\] \[(Hardware|Red|Software)\] /.exec(texto);
    if (!datos || /<\w+>|#\w+#/.test(texto)) throw new Error("Ticket incompleto.");
    return { texto, prioridad: datos[1], categoria: datos[2] };
  };
}
