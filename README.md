# CAU · Generador de incidencias

[![Pruebas CAU](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/workflows/pruebas.yml/badge.svg?branch=main)](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/workflows/pruebas.yml)

Generador de tickets de soporte técnico mediante gramáticas libres de contexto, desarrollado con Aventura.js, JavaScript vanilla y CSS nativo. El proyecto evoluciona mediante desarrollo guiado por especificaciones (OpenSpec).

**[Abrir aplicación en Vercel](https://apof-4-generador-aventuras-js.vercel.app)**

## Funcionalidades

- Generación de incidencias con prioridad, usuario, equipo, síntoma, contexto y nota técnica.
- Filtro por Hardware, Red, Software o Todas.
- Historial de los últimos cinco tickets, ordenado del más reciente al más antiguo.
- Copia del ticket actual o de cualquier entrada del historial.
- Limpieza del historial sin perder el ticket actual.
- Interfaz adaptable a escritorio y móvil.

## Desarrollo con OpenSpec

El cambio [ampliar-panel-cau](openspec/changes/ampliar-panel-cau/) organiza la ampliación del generador básico mediante el flujo spec-driven:

| Fase | Resultado |
| --- | --- |
| Exploración | [Investigación técnica y revisión de alternativas](docs/investigacion.md) |
| Propuesta | [proposal.md](openspec/changes/ampliar-panel-cau/proposal.md): motivación y alcance |
| Diseño | [design.md](openspec/changes/ampliar-panel-cau/design.md): gramática ramificada y módulos |
| Especificación | [spec.md](openspec/changes/ampliar-panel-cau/specs/panel-cau/spec.md): requisitos y escenarios |
| Implementación | [tasks.md](openspec/changes/ampliar-panel-cau/tasks.md): tareas independientes y criterios de aceptación |
| Validación | [GitHub Actions](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/runs/47172256113): OpenSpec 2.3.0, cuatro artefactos completos, validación estricta correcta y pruebas de la aplicación |

La planificación se incorporó antes de implementar las ampliaciones. Cada funcionalidad se desarrolló en su propia rama y se integró mediante pull requests. La lista de tareas conserva el estado de las comprobaciones; la revisión manual se registra por separado.

## Estructura

| Archivo | Responsabilidad |
| --- | --- |
| index.html | Interfaz semántica |
| styles.css | Diseño responsive y prioridades |
| aventura.js | Biblioteca original v2.4.1 |
| gramatica.js | Reglas de producción por categoría |
| generacion.js | Validación y expansión de reglas |
| historial.js | Estado del historial |
| portapapeles.js | Copia asíncrona |
| incidencias.js | Eventos y renderizado |
| openspec/ | Artefactos y configuración spec-driven |
| tests/ | Pruebas unitarias e integración |
| docs/ | Investigación, evaluación y validación |

La gramática utiliza las referencias nativas `<regla>` de Aventura.js 2.4.1 y conserva su API en español. Biblioteca de Sergio Rodríguez Gómez, [versión original](https://github.com/srsergiorodriguez/aventura/tree/323ab2f13d21d9c9eb20d9e2b9c5a4c65f249f7e), [licencia MIT](LICENSE-aventura.txt).

## Ejecución local

```bash
git clone https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS.git
cd APOF-4-Generador-Aventuras-JS
```

Abrir index.html mediante Live Server o ejecutar `python -m http.server 8000` y acceder a http://localhost:8000. La aplicación no requiere dependencias externas de ejecución.

El historial se mantiene durante la sesión. La copia requiere HTTPS o localhost y permisos de portapapeles.

## Validación

```bash
npm test
```

Las pruebas unitarias utilizan Node.js 22 o superior. La integración en Chrome comprueba filtros, historial, copia simulada y adaptación a 360 px. GitHub Actions ejecuta también la validación oficial de los artefactos OpenSpec.

[Resultados y revisión manual](docs/pruebas.md) · [Preguntas de evaluación](docs/evaluacion.md) · [Historial de pull requests](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/pulls?q=is%3Apr+is%3Amerged)

## Despliegue

Vercel sirve la aplicación estática desde la rama main del repositorio. Los cambios integrados en producción activan nuevos despliegues.
