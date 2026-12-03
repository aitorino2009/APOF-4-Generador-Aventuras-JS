## Why

El generador básico produce incidencias sin categoría y no permite recuperar tickets anteriores. Se necesita un panel CAU sencillo que permita filtrar la generación y consultar los últimos cinco tickets.

## What Changes

- Añadir usuario, subreglas técnicas y nota del técnico.
- Incorporar selector Todas, Hardware, Red y Software.
- Guardar un historial en memoria de cinco tickets, recientes primero.
- Permitir limpiar el historial y copiar el ticket actual o cualquiera del historial.
- Añadir estilos CSS nativos adaptables y accesibles.

## Capabilities

### New Capabilities
- `panel-cau`: generación categorizada, historial y copia de tickets.

### Modified Capabilities

Ninguna especificación previa registrada.

## Impact

index.html, incidencias.js, módulos de gramática e historial, styles.css, pruebas y documentación. Se conserva aventura.js original y su API en español. Sin backend ni almacenamiento persistente.
