# Validación

## Comprobaciones realizadas durante el desarrollo

- Generador base: 31 expansiones correctas después de corregir las etiquetas del enunciado.
- Gramática ampliada: 400 expansiones con la biblioteca real y rechazo de categoría desconocida.
- Interfaz: DOM simulado para generación inicial y tres filtros; cambio de selector sin generación.
- Historial: orden, cinco elementos, limpieza y conservación del actual, con DOM simulado.
- Copia: API ausente, permiso denegado, copia exacta del actual y de una entrada histórica; portapapeles simulado.
- CSS: comprobación estática de enlace, bloques, media queries y foco.
- GitHub Actions: [ejecución 47172007367](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/runs/47172007367) completada correctamente: 4 pruebas unitarias, 0 fallos, integración en Chrome real con filtros, historial, copia simulada y ancho de 360 px sin desbordamiento.

- OpenSpec 2.3.0: inicialización, validación estricta del cambio y estado de los cuatro artefactos correctos en [la ejecución de CI](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/runs/47172256113).
- Vercel: despliegue de producción desde main, con respuesta HTTP 200 en [la aplicación](https://apof-4-generador-aventuras-js.vercel.app).

La revisión manual complementa las pruebas automatizadas.

## Lista manual pendiente

- [ ] Abrir index.html mediante Live Server y revisar F12 > Console, sin errores.
- [ ] Generar tickets de las tres categorías y Todas.
- [ ] Cambiar el selector sin pulsar generar: actual e historial permanecen.
- [ ] Generar seis o más tickets: cinco, más reciente primero.
- [ ] Copiar el ticket actual y uno histórico, pegar en un editor y comparar.
- [ ] Limpiar: lista vacía, contador 0 / 5, ticket actual conservado; generar de nuevo: 1 / 5.
- [ ] Recargar: nuevo ticket inicial e historial reiniciado.
- [ ] Navegar con Tab, activar controles con teclado y comprobar foco.
- [ ] Revisar 360px y escritorio en DevTools, sin desbordamiento.

La tarea 5.3 de OpenSpec registra esta revisión manual.
