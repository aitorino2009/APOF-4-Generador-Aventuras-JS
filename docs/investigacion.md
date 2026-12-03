# Exploración y revisión de artefactos

## Fuentes
- [Aventura.js v2.4.1](https://github.com/srsergiorodriguez/aventura/tree/323ab2f13d21d9c9eb20d9e2b9c5a4c65f249f7e): API española y licencia MIT del código.
- [Programming Historian](https://programminghistorian.org/es/lecciones/generadores-aventura): gramáticas libres de contexto.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec/blob/main/docs/commands.md): explore, propose, apply; las specs viven en specs/<capacidad>/spec.md.
- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow): ramas pequeñas, commits coherentes y PR.
- [MDN módulos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules), [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent), [Clipboard](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText).

## Revisión
Se compararon tres gramáticas independientes con una única gramática ramificada. Se escogió una sola para compartir reglas y evitar desincronización. La primera prueba de expansión del código base detectó etiquetas #...# literales, corregidas con <...> en la PR inicial; 31 generaciones correctas después de la corrección.

Se divide historial y copia porque el primero es estado síncrono y la segunda es una operación asíncrona con permisos. Se separa explícitamente la validación automática de la revisión manual. Se decide incluir la copia ahora porque la introducción de la práctica la menciona, aunque la pregunta final la plantee como posible mejora.

## Flujo de trabajo OpenSpec

El cambio ampliar-panel-cau se organizó según el esquema spec-driven. La propuesta, el diseño, la especificación y las tareas se incorporaron en la [PR #2](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/pull/2), antes de las ramas de implementación. Las tareas se dividieron por responsabilidades y se comprobaron de forma incremental.

La CLI oficial de OpenSpec 2.3.0 confirmó la inicialización, la validez estricta del cambio y los cuatro artefactos completos en [GitHub Actions](https://github.com/aitorino2009/APOF-4-Generador-Aventuras-JS/actions/runs/47172256113).
