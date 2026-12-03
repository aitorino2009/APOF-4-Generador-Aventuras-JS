// Inyectar el portapapeles permite probar éxito y rechazo sin permisos reales.
export async function copiarTexto(texto, portapapeles = globalThis.navigator?.clipboard) {
  if (!portapapeles || typeof portapapeles.writeText !== "function") {
    throw new Error("Portapapeles no disponible.");
  }
  await portapapeles.writeText(texto);
}
