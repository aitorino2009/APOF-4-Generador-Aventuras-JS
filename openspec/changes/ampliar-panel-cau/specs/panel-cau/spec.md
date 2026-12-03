## ADDED Requirements

### Requirement: Generación categorizada
El sistema SHALL generar una incidencia inicial y permitir generar otras con Aventura.js, incluyendo prioridad, usuario, equipo, síntoma, contexto y nota técnica.

#### Scenario: Selección de una categoría concreta
- **WHEN** se selecciona Hardware, Red o Software y se pulsa Nueva incidencia
- **THEN** el ticket pertenece a esa categoría y utiliza sus subreglas técnicas

#### Scenario: Todas las categorías
- **WHEN** se selecciona Todas y se genera una incidencia
- **THEN** se expande inicio y el resultado pertenece a una de las tres categorías

#### Scenario: Cambio sin generación
- **WHEN** se modifica el selector
- **THEN** el ticket actual y el historial no cambian hasta pulsar Nueva incidencia

### Requirement: Historial limitado
El sistema SHALL conservar en memoria hasta cinco tickets incluyendo el inicial, con el más reciente primero.

#### Scenario: Sexto ticket
- **WHEN** se genera un sexto ticket
- **THEN** se descarta el más antiguo y se muestran exactamente cinco

#### Scenario: Limpieza
- **WHEN** se pulsa Limpiar historial
- **THEN** la lista queda vacía, el ticket actual permanece y la próxima generación añade un único ticket

#### Scenario: Recarga
- **WHEN** se recarga la página
- **THEN** se reinicia el historial y se genera un nuevo ticket inicial

### Requirement: Copia de tickets
El sistema SHALL ofrecer copia del ticket actual y de cada ticket del historial.

#### Scenario: Copia correcta
- **WHEN** se pulsa Copiar y el portapapeles acepta la operación
- **THEN** se copia exactamente el texto completo y se anuncia el éxito

#### Scenario: Copia denegada
- **WHEN** el navegador rechaza la copia o no dispone de Clipboard API
- **THEN** se informa del fallo y el texto sigue disponible para selección manual

### Requirement: Interfaz accesible y adaptable
El sistema SHALL usar HTML semántico, controles etiquetados, foco visible y CSS nativo con prioridades identificables por texto y color.

#### Scenario: Pantalla estrecha
- **WHEN** se usa un dispositivo móvil
- **THEN** los controles y el historial se adaptan al ancho disponible sin desbordamiento horizontal
