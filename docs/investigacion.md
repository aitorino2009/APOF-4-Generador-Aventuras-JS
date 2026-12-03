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

## Alcance del flujo
Los artefactos se preparan y revisan mediante la API de GitHub, siguiendo el esquema spec-driven. No se afirma haber ejecutado los comandos slash ni openspec init en VS Code; para reproducir la integración local, ejecutar openspec init y openspec validate ampliar-panel-cau --strict.
