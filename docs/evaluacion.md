# Preguntas de evaluación

## 1. ¿Cómo se organizaron las reglas?

Se optó por una única gramática. La regla inicio elige entre inicioHardware, inicioRed e inicioSoftware. Las tres ramas comparten prioridad, usuario y contexto, mientras que equipo, fallo y nota técnica dependen de la categoría. El selector dirige la expansión a la raíz concreta o a inicio para Todas. De este modo se evita repetir listas y se mantienen los métodos españoles de Aventura.

## 2. ¿Qué tarea se dividió o editó?

Se separó la tarea de historial en 3.1 (estado, orden, límite y limpieza) y 3.2 (copia asíncrona y permisos); son responsabilidades distintas y pueden probarse por separado. También se corrigió la sintaxis de las referencias tras la primera prueba real de JavaScript. Las pruebas de integración posteriores en Chrome comprobaron ambas responsabilidades. La revisión manual en Live Server figura por separado en la lista de validación.

## 3. ¿Qué artefactos actualizar antes de añadir copia?

Primero proposal.md para explicar el alcance y la necesidad. Luego specs/panel-cau/spec.md para definir el texto exacto a copiar, éxito, permiso denegado y alternativa manual; después design.md para decidir Clipboard API y separar el módulo de copia del DOM. Finalmente tasks.md para dividir implementación, estados de interfaz y pruebas. En este proyecto la copia ya se incluye porque el enunciado la menciona expresamente; el proceso sería el mismo para ampliar su comportamiento.
