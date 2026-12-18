# Bitácora de desarrollo — Motor Patitas

## MiniReto 1: nodo y cadena manual

Cada nodo almacena una atención en `dato` y una referencia al siguiente nodo en `siguiente`.

```text
cabeza
  |
  v
[Nodo: vacunación] -> [Nodo: control de peso] -> [Nodo: limpieza dental] -> null
```

Las atenciones se enlazaron en orden cronológico. El recorrido usa `while (actual !== null)` y avanza mediante `actual = actual.siguiente`.

Costo del historial de Lola:

- Vacunación: $85.000
- Control de peso: $40.000
- Limpieza dental: $150.000
- Total: $275.000

### Experimento: perder un enlace

Al ejecutar `primera.siguiente = null`, la cadena queda así:

```text
cabeza
  |
  v
[Vacunación] -> null

[Control de peso] -> [Limpieza dental] -> null
```

El recorrido desde `cabeza` solo alcanza el primer nodo. Los otros nodos siguen existiendo mientras haya referencias a ellos, pero dejaron de ser accesibles desde la cabeza. En una estructura real, perder esa referencia puede dejar información fuera del historial.

## MiniReto 2: inserciones

### Agregar al final

- Lista vacía: cabeza y cola apuntan al nuevo nodo.
- Un nodo: el siguiente de la cola apunta al nuevo nodo y la cola se actualiza.
- Varios nodos: se enlaza desde la cola actual y se mueve la referencia cola.

```text
Vacía:       cabeza -> null       cola -> null
Agregar A:   cabeza -> [A] <- cola
Agregar B:   cabeza -> [A] -> [B] <- cola
Agregar C:   cabeza -> [A] -> [B] -> [C] <- cola
```

### Agregar al inicio

- Lista vacía: cabeza y cola apuntan al nuevo nodo.
- Un nodo: el nuevo nodo apunta a la cabeza anterior y cabeza se actualiza.
- Varios nodos: se repite el cambio de cabeza sin recorrer la lista.

```text
Antes:       cabeza -> [B] -> [C] <- cola
Agregar A:   cabeza -> [A] -> [B] -> [C] <- cola
```

### Complejidad de métodos

| Método | Complejidad | Motivo |
|---|---:|---|
| agregarAlFinal | O(1) | Usa directamente la referencia cola. |
| agregarAlInicio | O(1) | Solo cambia referencias de cabeza y del nodo nuevo. |
| recorrer | O(n) | Visita cada nodo una vez. |
| aArreglo | O(n) | Recorre todos los nodos para copiarlos. |
| estaVacia | O(1) | Consulta cabeza. |
| obtenerTamanio | O(1) | Devuelve el contador. |

## MiniReto 3: correcciones de historial

### Eliminar la cabeza

```text
Antes:  cabeza -> [A] -> [B] -> [C] -> null
Después: cabeza --------> [B] -> [C] -> null
```

### Eliminar un nodo intermedio

```text
Antes:  [A] -> [B] -> [C]
Después:[A] -------> [C]
```

El nodo anterior pasa a apuntar al siguiente del nodo eliminado.

### Eliminar la cola

```text
Antes:  [A] -> [B] -> [C] -> null   (cola = C)
Después:[A] -> [B] -> null          (cola = B)
```

En una lista simplemente enlazada no existe una referencia al nodo anterior de la cola. Por eso hay que recorrer desde cabeza para encontrar el penúltimo nodo y convertirlo en la nueva cola.

### Complejidad de búsqueda y correcciones

| Método | Complejidad | Motivo |
|---|---:|---|
| buscar | O(n) | En el peor caso revisa todos los nodos. |
| insertarDespuesDe | O(n) | Busca el nodo objetivo; enlazar el nuevo nodo es O(1). |
| eliminar | O(n) | Busca el nodo y su anterior; el cambio de enlaces es O(1). |

## MiniReto 4: lista enlazada vs. arreglo

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1) con referencia a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) por desplazamiento |
| Acceder a la posición k | O(n) | O(1) por índice |
| Buscar por condición | O(n) | O(n) |
| Eliminar la primera coincidencia | O(n) para buscar; O(1) para desenlazar | O(n) por búsqueda y desplazamiento |

La lista enlazada facilita insertar al inicio y no requiere desplazar elementos. El arreglo permite acceso directo por índice y suele ser más práctico cuando se necesita consultar posiciones.

## Verificación de reportes

| Mascota | Atenciones | Total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

La última vacunación se consulta mediante `buscar`, usando una condición sobre el motivo de la atención.

## MiniReto 5: sala de espera con cola FIFO

La cola reutiliza `Nodo` y conserva dos referencias: `frente` (próximo turno) y `final` (último turno). Encolar enlaza desde el final; desencolar mueve el frente. Ninguna de las dos operaciones recorre la cadena.

```text
Después de encolar Lola, Toby y Mía:
frente                                      final
  |                                           |
  v                                           v
[Lola] -> [Toby] -> [Mía] -> null

Después de desencolar una vez:
frente                     final
  |                          |
  v                          v
[Toby] -> [Mía] -> null
```

Si se desencola el último nodo, tanto `frente` como `final` vuelven a `null`. Desencolar una cola vacía devuelve `null`.

### Pruebas y rendimiento con 100.000 turnos

`node pruebas/cola.js` verifica cinco turnos en orden FIFO, el frente, el tamaño y los casos de cola vacía. También ejecuta la comparación solicitada con `console.time`.

Una ejecución de referencia en este entorno registró aproximadamente:

| Implementación | Encolar 100.000 | Desencolar 100.000 |
|---|---:|---:|
| Cola enlazada | 15,63 ms | 3,42 ms |
| Arreglo (`push` / `shift`) | 6,26 ms | 697,67 ms |

Los tiempos dependen del equipo, la carga y la versión de Node.js; no son constantes universales. Lo importante es la complejidad: `encolar` y `desencolar` de la cola enlazada son O(1), mientras que `push` es O(1) amortizado y `shift` es O(n), porque debe reindexar/desplazar los elementos restantes. Por eso el arreglo puede encolar rápido, pero retirar repetidamente desde el inicio se vuelve costoso.

| Operación | Cola enlazada | Arreglo |
|---|---:|---:|
| Encolar al final | O(1) | O(1) amortizado con `push` |
| Desencolar al frente | O(1) | O(n) con `shift` |
| Ver frente | O(1) | O(1) en índice 0 |
| Consultar tamaño | O(1) con contador | O(1) con `length` |

## MiniReto 6: urgencias primero

La recepción mantiene dos colas FIFO independientes. Cuando el consultorio queda libre, toma primero una urgencia; si no hay urgencias esperando, toma una consulta general. Una consulta que ya comenzó no se interrumpe.

### Cálculo manual de la mañana

Cada consulta dura 20 minutos. El consultorio atiende a Toby desde las 08:00. Las llegadas ocurridas mientras se atiende se acumulan en sus respectivas colas. Al quedar libre el consultorio, se elige la primera urgencia disponible.

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---:|---|---|---|---|---:|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Promedio de urgencias: (10 + 15 + 0) / 3 = **8,33 minutos**.

Promedio de generales: (0 + 75 + 80 + 80) / 4 = **58,75 minutos**.

El orden conserva FIFO dentro de cada tipo. Toby ya estaba en consulta cuando llegó Luna; por eso la urgencia no lo interrumpe. A las 09:00 Rocky ya llegó y tiene prioridad sobre Max, Simón y Nala.

### Complejidad

- `registrarLlegada`: O(1), porque encola en una de las dos colas.
- `llamarSiguiente`: O(1), porque consulta cuál cola tiene prioridad y desencola su frente.
- `estaVacia`: O(1), consulta ambas colas.

La prueba `node pruebas/recepcion.js` verifica que las urgencias se atienden antes que las generales y que se conserva el orden de llegada dentro de cada grupo.

## MiniReto 7: pila y acciones reversibles

`Pila` reutiliza `Nodo` y mantiene una referencia `tope`. Se eligieron nodos para que `apilar` y `desapilar` sean O(1) sin desplazar elementos. La estructura sigue LIFO: el último dato agregado es el primero en salir.

| Método | Complejidad | Motivo |
|---|---:|---|
| apilar | O(1) | El nuevo nodo apunta al tope anterior. |
| desapilar | O(1) | El tope avanza a su siguiente nodo. |
| verTope | O(1) | Consulta una referencia. |
| estaVacia | O(1) | Comprueba si tope es null. |
| tamanio | O(1) | Devuelve el contador. |

`Editor` administra dos pilas: deshacer y rehacer. Cada acción guarda el tipo, la mascota, la atención y, para una eliminación, la atención anterior para poder restaurar su posición. Una acción nueva vacía la pila de rehacer.

### Traza de ocho pasos

Las pilas se muestran desde el tope hacia abajo. El historial corresponde a Lola.

| Paso | Acción | Historial después | Pila deshacer | Pila rehacer |
|---:|---|---|---|---|
| 1 | Agregar A | A | agregar A | vacía |
| 2 | Agregar B | A, B | agregar B; agregar A | vacía |
| 3 | Eliminar A | B | eliminar A; agregar B; agregar A | vacía |
| 4 | Deshacer | A, B | agregar B; agregar A | eliminar A |
| 5 | Deshacer | A | agregar A | agregar B; eliminar A |
| 6 | Rehacer | A, B | agregar B; agregar A | eliminar A |
| 7 | Agregar C | A, B, C | agregar C; agregar B; agregar A | vacía |
| 8 | Rehacer | A, B, C | agregar C; agregar B; agregar A | vacía |

En el paso 7 se vacía la pila de rehacer. Por eso el paso 8 no modifica el historial y devuelve `null`. La prueba `node pruebas/pila-editor.js` verifica la secuencia y el comportamiento LIFO.

## MiniReto 8: Patitas v0.2 integrado

La simulación conecta `Recepcion`, `Cola`, `Editor`, `Pila` y `RegistroClinico`. Al terminar cada consulta se registra la atención en el historial correspondiente.

### Corrección de un error de recepción

En la primera atención se simula el error de guardar la consulta de Toby bajo la mascota Max. Inmediatamente se ejecuta `deshacer()` y luego se registra la misma atención bajo Toby. El resultado final conserva una atención para Toby y una para Max; la atención equivocada no queda duplicada ni en el historial incorrecto.

La simulación también llama a `llamarSiguiente()` con una recepción vacía. El método devuelve `null` y el programa muestra `No hay turnos pendientes.` sin lanzar una excepción.

### Tabla general de estructuras

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| Nodo | Enlace | Unidad que almacena un dato y apunta al siguiente | Acceso a dato/siguiente O(1) |
| ListaEnlazada | Secuencial | Historial de atenciones por mascota | Agregar inicio/final O(1); buscar/eliminar O(n); recorrer O(n) |
| Cola | FIFO | Turnos de recepción | Encolar/desencolar/ver frente O(1) |
| Dos colas en Recepcion | Prioridad + FIFO | Urgencias antes que generales, FIFO dentro de cada tipo | Registrar y llamar O(1) |
| Pila | LIFO | Historial de acciones reversibles | Apilar/desapilar/ver tope O(1) |
| Dos pilas en Editor | Deshacer/rehacer | Revertir y reaplicar acciones clínicas | Movimiento entre pilas O(1), aplicar cambios en lista O(n) |
| Map en RegistroClinico | Clave-valor | Asociar mascota con su historial | Obtener/crear historial O(1) promedio |

### Verificación integrada

La simulación produce siete atenciones, sin atender a ninguna mascota antes de su llegada. El orden y los tiempos coinciden con el cálculo manual del MiniReto 6. Los promedios se calculan con los turnos de cada tipo, incluyendo a Toby (espera cero) entre las consultas generales.

### Cierre de aceptación v0.2

Se ejecutaron las pruebas automatizadas de nodos, lista, operaciones, cola, recepción, pila/editor y simulación. La salida integrada confirma siete historiales con una atención cada uno y no conserva la captura temporal bajo el paciente equivocado. Los tiempos medidos del benchmark son una observación de una ejecución local y pueden variar al repetirla.
