# Red Frontier

**24 horas de una red de energía y movilidad.** Experiencia ficticia en español para una reunión ejecutiva de descubrimiento de IA. Las personas lideran; los agentes operan dentro de límites definidos.

## Archivos

- `index.html`: estructura, mapa SVG y pantalla de cierre.
- `styles.css`: diseño responsive, ciclo día/noche y animaciones.
- `app.js`: eventos, reloj, controles y métricas ilustrativas.
- `red-imaginaria.jpg`: panorámica sintética generada para este escenario ficticio.

No hay frameworks, dependencias externas, llamadas de red ni proceso de compilación. Podés abrir `index.html` directamente en un navegador moderno. La imagen es generada y no representa instalaciones reales; los marcadores son referencias narrativas, no ubicaciones geográficas.

## Publicar en GitHub Pages

1. Creá un repositorio y agregá estos cinco archivos en la raíz de la rama `main`.
2. En la configuración del repositorio, entrá a **Pages**.
3. Elegí publicar desde una rama; seleccioná **main** y **/ (root)**. Guardá.
4. Cuando termine la publicación, abrí la dirección que muestra GitHub Pages.

Los enlaces a CSS y JavaScript son relativos: funcionan tanto en un sitio de usuario como en un sitio de repositorio. No se requiere configurar un dominio.

## Recorrer el día

El recorrido comienza pausado a las **06:00**. El botón de inicio o de reproducción recorre el día hasta las **06:00 del día siguiente**, en aproximadamente cinco minutos. Cada escena detiene brevemente el reloj mientras presenta los cinco pasos del agente. Pausar también detiene esa secuencia.

- Arrastrá la línea de tiempo para explorar. Cada escena comienza en la primera fase.
- Seleccioná una de las cinco fases para detener el recorrido y ver sobre la imagen qué información se combina, qué resultado se genera y quién interviene. Reanudá con el botón de reproducción.
- Seleccioná un marcador o un nodo con evento para ir a esa escena. Durante la reproducción, las fases avanzan automáticamente.
- Al elegir un momento, la vista se acerca a la instalación y muestra qué ocurre y quién decide. **Ver toda la red** recupera la panorámica sin cambiar el momento seleccionado. También podés usar los cinco accesos debajo de la imagen.
- **Flechas izquierda/derecha:** evento anterior/siguiente. Cuando el control deslizante tiene foco, las flechas ajustan la hora de manera nativa.
- **Espacio:** reproducir/pausar. Con foco en un botón, conserva la activación nativa de ese botón.
- **P:** activar/desactivar presentación. Oculta controles e inicia la reproducción. **Escape** también permite salir.
- **Negocio / Cómo funciona:** mostrar el proceso o superponer su arquitectura.
- El cierre permite volver al inicio. En presentación, el nuevo recorrido comienza automáticamente.

La preferencia del sistema de movimiento reducido elimina animaciones decorativas e inmoviliza camiones y pulsos; las fases siguen avanzando con el reloj. Al ocultar la pestaña, el recorrido se suspende y continúa sin saltos al regresar.

## Editar los eventos

Al inicio de `app.js`, `EVENTS` es un array con sintaxis JSON. Podés cambiar los textos, las horas y los nodos sin tocar la lógica:

```json
{
  "id": "inventario",
  "time": "07:10",
  "node": "station-214",
  "category": "Estación",
  "title": "Diferencia de inventario en tanque",
  "location": "Estación 214",
  "summary": "Una señal operativa se convierte en una revisión trazable.",
  "steps": [
    "Detecta la brecha.",
    "Entiende las posibles causas.",
    "Propone una revisión.",
    "Genera un aviso dentro de sus permisos.",
    "Escala al responsable de zona."
  ],
  "evidence": [
    ["MEDICIÓN", "VENTAS", "Brecha detectada"],
    ["DESCARGAS", "LECTURAS", "Causas posibles"],
    ["CAUSAS", "REGLAS", "Revisión propuesta"],
    ["REVISIÓN", "PERMISOS", "Aviso generado"],
    ["UMBRAL", "RESPONSABLE", "Decisión humana"]
  ],
  "person": "Responsable de zona",
  "decision": "Aprueba la revisión.",
  "impact": "Menos conciliación manual.",
  "hse": false
}
```

`steps` debe contener exactamente cinco frases, en el orden **DETECTA → ENTIENDE → PROPONE → ACTÚA → ESCALA**. Usá horas de 24 horas en formato `HH:MM`. El programa ordena los eventos desde las 06:00: **05:40 aparece al final**, no al principio. Una hora anterior a 06:00 pertenece al día siguiente.

`evidence` contiene cinco ternas de textos, una por fase: las dos entradas que se comparan o conectan y el resultado que se muestra en la escena. La decisión final se toma de `person` y `decision`.

Nodos disponibles: `station-214`, `station-216`, `station-218`, `station-219`, `station-221`, `station-223`, `station-225`, `aviation`, `lubricants` y `operations`. `VIEW_POSITIONS` define el punto de enfoque de cada nodo sobre la imagen sintética. Las estaciones comparten un área ilustrativa; no son direcciones reales. Conservá identificadores de evento únicos.

`hse: true` marca una alerta roja, resalta además el centro de operaciones y contabiliza el escalamiento humano desde la detección. El texto debe dejar explícito que la persona interviene inmediatamente y que el agente nunca decide solo.

Para cambiar el ritmo, editá `MINUTES_PER_SECOND`, `STEP_SECONDS` y `EVENT_HOLD_SECONDS`. La pausa por escena debe ser mayor que cuatro veces `STEP_SECONDS` para que todos los pasos tengan tiempo de aparecer.

## Métricas y límites

Todos los nombres, situaciones y valores son ficticios e ilustrativos. No representan datos, clientes ni resultados de una empresa real. Los contadores se reconstruyen al buscar una hora; no acumulan duplicados al volver a visitar eventos.

Las métricas muestran el número de escenas detectadas, los escalamientos ya mostrados y una estimación ficticia de **2,4 horas liberadas por escena**. El ejemplo de detección a acción compara **45 minutos antes / 8 minutos después**, no una medición real. Estas constantes se pueden editar en `renderMetrics`.

Los agentes no están conectados a sistemas reales: esta es una representación narrativa. Las propuestas comerciales, los ajustes de inventario, las excepciones y la respuesta de seguridad mantienen un responsable humano.
