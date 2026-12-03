## Context

El repositorio partió vacío. La primera PR incorpora el generador del enunciado y corrige su sintaxis: Aventura.js 2.4.1 expande <regla>, no #regla#. Se preservan las cuatro prioridades, la regla inicio y los métodos new Aventura("es"), fijarGramatica, probarGramatica y expandirGramatica.

## Goals / Non-Goals

**Goals:** mantener una gramática única, añadir categorías coherentes, separar estado y DOM, conservar cinco tickets, permitir copia y limpieza.
**Non-Goals:** backend, cuentas, persistencia, frameworks o dependencias CSS.

## Decisions

1. Una gramática única en gramatica.js, con inicio -> inicioHardware/inicioRed/inicioSoftware. Las tres ramas comparten prioridad, usuario y contexto, y tienen equipo, síntoma y nota propios. Cada rama emite una etiqueta de categoría explícita; evita inferirla a partir del texto.
2. El selector solo afecta a la siguiente generación; cambiarlo no altera el ticket actual ni el historial. Todas expande inicio. Cada categoría concreta expande su regla raíz.
3. Separar generacion.js (API de Aventura), historial.js (estado acotado) e incidencias.js (interacción DOM), mediante módulos ES. Cargar aventura.js como script clásico antes del módulo; sin modificar el proveedor.
4. Historial en memoria: incluye el ticket inicial, unshift/slice, orden descendente. Limpiar no borra el ticket actual ni lo reintroduce hasta generar otro. La recarga reinicia la sesión.
5. Copiar usando navigator.clipboard.writeText desde el clic; anunciar éxito solo tras resolver la promesa y mostrar un mensaje si falla. Usar textContent, createElement y replaceChildren.
6. CSS separado con variables, estados de foco, diseño adaptable y prioridad escrita además del color.

## Risks / Trade-offs

- Una gramática independiente por categoría duplicaría reglas comunes; una única gramática evita esa duplicación.
- La selección aleatoria puede repetir resultados; es normal.
- Clipboard requiere contexto seguro (localhost o HTTPS) y permiso; se ofrece selección manual si no está disponible.
- La revisión visual y Live Server requieren navegador real. Los ensayos automáticos de lógica no los sustituyen.
