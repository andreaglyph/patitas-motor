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
