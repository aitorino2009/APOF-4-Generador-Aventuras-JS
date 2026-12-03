// Las referencias <regla> son la sintaxis nativa de Aventura.js 2.4.1.
export const gramaticaIncidencias = {
  inicio: ["<inicioHardware>", "<inicioRed>", "<inicioSoftware>"],
  inicioHardware: ["[<prioridad>] [Hardware] <usuario> informa: <equipoHardware> <falloHardware> <contexto>. Nota técnica: <notaHardware>."],
  inicioRed: ["[<prioridad>] [Red] <usuario> informa: <equipoRed> <falloRed> <contexto>. Nota técnica: <notaRed>."],
  inicioSoftware: ["[<prioridad>] [Software] <usuario> informa: <equipoSoftware> <falloSoftware> <contexto>. Nota técnica: <notaSoftware>."],
  prioridad: ["BAJA", "MEDIA", "ALTA", "CRÍTICA"],
  usuario: ["Un docente", "Un administrativo", "El técnico de guardia", "Una usuaria de recepción"],
  contexto: ["después de una actualización automática", "al iniciar la jornada", "justo antes de una reunión importante", "tras un reinicio"],
  equipoHardware: ["el portátil de contabilidad", "el equipo de recepción", "el proyector de la sala de reuniones", "el monitor del aula"],
  falloHardware: ["no responde al pulsar el botón de encendido", "se apaga inesperadamente", "emite un ruido extraño", "muestra una imagen intermitente"],
  notaHardware: ["revisar alimentación y conexiones", "probar con otro cable compatible", "comprobar la temperatura del equipo", "registrar el estado de los periféricos"],
  equipoRed: ["el portátil del aula", "el equipo de recepción", "la impresora de red", "el punto de acceso de la biblioteca"],
  falloRed: ["pierde la conexión Wi-Fi cada pocos minutos", "no obtiene una dirección IP", "no responde al ping de diagnóstico", "pierde la conexión con la red local"],
  notaRed: ["comprobar cableado y enlace", "revisar la configuración IP y DHCP", "verificar puerta de enlace y DNS", "probar la conexión desde otro dispositivo"],
  equipoSoftware: ["el portátil de contabilidad", "el equipo de recepción", "el ordenador del aula", "el equipo de administración"],
  falloSoftware: ["muestra un error de permiso al imprimir", "se queda bloqueado al abrir el navegador", "no inicia la aplicación de gestión", "muestra un aviso de licencia"],
  notaSoftware: ["revisar permisos y registros", "comprobar la versión instalada", "vaciar la caché de la aplicación", "probar con un perfil de usuario distinto"]
};
