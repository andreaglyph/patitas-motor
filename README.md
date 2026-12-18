# Motor Patitas v1.0

Motor de consola para una veterinaria que integra historiales clínicos, recepción con prioridad, correcciones con deshacer/rehacer y un catálogo de servicios anidado.

## Requisitos

- Node.js 18 o superior.
- Git (opcional).

No se necesitan dependencias externas.

## Ejecutar

Desde la raíz:

```bash
node demo.js
node pruebas/todo.js
```

También pueden ejecutarse las pruebas individuales anteriores:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/operaciones.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila-editor.js
node pruebas/simulacion.js
```

## Estructura

```text
src/
├── estructuras/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── Cola.js
│   └── Pila.js
├── dominio/
│   ├── RegistroClinico.js
│   ├── Recepcion.js
│   ├── Editor.js
│   └── catalogo.js
├── Nodo.js
├── ListaEnlazada.js
├── Cola.js
├── Pila.js
├── RegistroClinico.js
├── Recepcion.js
├── Editor.js
├── catalogo.js
├── reporte.js
└── simulacion.js
demo.js
pruebas/
```

Los archivos en las carpetas `src/estructuras` y `src/dominio` son módulos compatibles con la organización de carpetas. Los archivos raíz se mantienen para conservar las rutas utilizadas por las pruebas y demostraciones anteriores.

## Uso de las estructuras

- `Nodo` representa una atención, un turno o una acción enlazada.
- `ListaEnlazada` administra los historiales por mascota.
- `Cola` implementa la sala de espera FIFO.
- `Pila` implementa deshacer/rehacer.
- `RegistroClinico` relaciona mascotas con sus historiales.
- `Recepcion` atiende urgencias antes que consultas generales.
- `Editor` registra cambios reversibles.
- `catalogo.js` recorre servicios anidados, busca rutas y calcula paquetes.

## Complejidad

| Estructura / operación | Tiempo | Memoria auxiliar |
|---|---:|---:|
| Nodo: acceso a dato/siguiente | O(1) | O(1) |
| Lista: agregar al inicio/final | O(1) | O(1) |
| Lista: buscar, insertar, eliminar, recorrer | O(n) | O(1) iterativo |
| Lista: métodos recursivos | O(n) | O(n) pila |
| Lista: imprimir al revés recursivo | O(n) | O(n) pila |
| Cola: encolar, desencolar, ver frente | O(1) | O(1) |
| Pila: apilar, desapilar, ver tope | O(1) | O(1) |
| Registro: obtener/crear historial | O(1) promedio | O(h) por mascota |
| Recepción: registrar y llamar siguiente | O(1) | O(n) con turnos |
| Editor: deshacer/rehacer | O(1) por pila; corrección puede ser O(n) | O(n) acciones |
| Catálogo: recorrer, buscar, ruta, rango | O(s) servicios recorridos | O(d) pila recursiva |
| Catálogo: profundidad | O(s) | O(d) pila recursiva |
| Paquete: sumar todos los precios | O(s) | O(d) pila recursiva |

`n` es el número de nodos, `h` el número de mascotas, `s` el número total de categorías y servicios, y `d` la profundidad máxima del catálogo.
