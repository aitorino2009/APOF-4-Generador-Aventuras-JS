# CAU · Generador de incidencias

Aplicación educativa que genera tickets de soporte técnico con gramáticas libres de contexto. HTML semántico, CSS nativo y JavaScript vanilla; sin frameworks, backend ni dependencias de ejecución externas.

## Ejecutar

```bash
git clone https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS.git
cd APOF-4-Generador-Aventuras-JS
```

Abre la carpeta en VS Code y ejecuta **Open with Live Server** sobre index.html. Alternativa: `python -m http.server 8000` y http://localhost:8000. Los módulos ES necesitan un servidor HTTP; no se recomienda abrir el archivo mediante file://.

Al cargar aparece una incidencia. Elige Todas, Hardware, Red o Software y pulsa Nueva incidencia. El historial conserva cinco tickets en memoria (el más reciente arriba). Puedes copiar el actual o una entrada histórica; limpiar solo vacía el historial. No se guarda información entre recargas. El portapapeles requiere localhost/HTTPS y permisos del navegador.

## Organización

| Archivo | Responsabilidad |
| --- | --- |
| index.html | Interfaz semántica |
| styles.css | Diseño responsive y prioridades |
| aventura.js | Biblioteca original v2.4.1 (sin modificar) |
| gramatica.js | Reglas de producción por categoría |
| generacion.js | Validación y expansión con Aventura |
| historial.js | Estado del historial |
| portapapeles.js | Copia asíncrona |
| incidencias.js | Eventos y renderizado |
| openspec/ | Artefactos del cambio |
| tests/ | Pruebas unitarias e integración |
| docs/ | Investigación, evaluación y pruebas |

La sintaxis real de Aventura.js v2.4.1 es `<regla>`, no `#regla#`. Se utiliza la API en español del enunciado. Biblioteca de Sergio Rodríguez Gómez, [versión 2.4.1](https://github.com/srsergiorodriguez/aventura/tree/323ab2f13d21d9c9eb20d9e2b9c5a4c65f249f7e), [licencia MIT](LICENSE-aventura.txt).

## Pruebas

[GitHub Actions](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions) ejecuta pruebas unitarias y de integración en Chrome. [Primera ejecución correcta](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/runs/47172007367).

Con Node.js 22 o superior: `npm test`. No requiere npm install. Para integración real, inicia Live Server y abre `tests/navegador.html`; debe indicar PASS. La copia de esa prueba usa un portapapeles simulado; verifica también el portapapeles real siguiendo [la lista de pruebas manuales](docs/pruebas.md).

## OpenSpec

El cambio activo [ampliar-panel-cau](openspec/changes/ampliar-panel-cau/) conserva sus cuatro artefactos y tareas. El flujo se ha reproducido mediante ramas y la API de GitHub, no ejecutando comandos en el VS Code del usuario.

El flujo CI también incluye inicialización sin asistente y validación estricta de los artefactos con OpenSpec 2.3.0. Para configurar la integración en el entorno local, instala OpenSpec siguiendo sus [instrucciones](https://github.com/Fission-AI/OpenSpec), ejecuta `openspec init` y selecciona tu asistente. Después, `openspec validate ampliar-panel-cau --strict`. Consulta el estado con `openspec status --change ampliar-panel-cau`. Tras revisar la última prueba manual, usa `/opsx:apply ampliar-panel-cau` en un asistente compatible (el comando puede variar).

[Investigación](docs/investigacion.md) · [Respuestas de evaluación](docs/evaluacion.md) · [Comprobaciones](docs/pruebas.md)
