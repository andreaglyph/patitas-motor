# Motor Patitas v0.2

Proyecto de práctica en JavaScript para administrar la recepción y los historiales clínicos de una veterinaria mediante estructuras de datos. La versión 0.2 integra listas enlazadas, colas FIFO, pilas LIFO, prioridad de urgencias y un editor con deshacer/rehacer.

## Requisitos

- Node.js 18 o superior.
- Git (opcional, para control de versiones).
- No se necesitan dependencias externas.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── reporte.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── operaciones.js
│   ├── cola.js
│   ├── recepcion.js
│   ├── pila-editor.js
│   └── simulacion.js
├── bitacora.md
└── README.md
```

## Cómo ejecutar

Desde la carpeta raíz del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/operaciones.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila-editor.js
node pruebas/simulacion.js
node src/reporte.js
node src/simulacion.js
```

`pruebas/cola.js` también compara con `console.time` el encolado y desencolado de 100.000 elementos usando la cola enlazada y un arreglo con `push`/`shift`.

## Funcionalidades

- `Nodo`: almacena `dato` y `siguiente`.
- `ListaEnlazada`: administra cabeza, cola y tamaño; permite inserción, recorrido, búsqueda e eliminación.
- `RegistroClinico`: utiliza un `Map` para asociar cada mascota con su lista de atenciones.
- `Cola`: implementa FIFO con referencias a frente y final; encolar y desencolar son O(1).
- `Recepcion`: administra dos colas y prioriza urgencias, manteniendo FIFO dentro de cada tipo.
- `Pila`: implementa LIFO con nodos y operaciones O(1).
- `Editor`: registra acciones sobre historiales y permite deshacer/rehacer con dos pilas.
- `simulacion.js`: procesa las siete llegadas del sábado, calcula las esperas, registra las atenciones en los historiales, corrige una captura equivocada mediante deshacer y valida la sala vacía.

## Resultado de la simulación

Cada consulta dura 20 minutos. El orden esperado es:

| Orden | Mascota | Llegada | Inicio | Espera |
|---:|---|---|---|---:|
| 1 | Toby | 08:00 | 08:00 | 0 min |
| 2 | Luna | 08:10 | 08:20 | 10 min |
| 3 | Kira | 08:25 | 08:40 | 15 min |
| 4 | Rocky | 09:00 | 09:00 | 0 min |
| 5 | Max | 08:05 | 09:20 | 75 min |
| 6 | Simón | 08:20 | 09:40 | 80 min |
| 7 | Nala | 08:40 | 10:00 | 80 min |

- Espera promedio de urgencias: 8,33 minutos.
- Espera promedio de consultas generales: 58,75 minutos.

## Control de versiones

Los MiniRetos 1 a 8 se organizan en commits independientes. Para publicar el proyecto, crea un repositorio público `patitas-motor` en GitHub y conecta el remoto:

```bash
git branch -M main
git remote add origin https://github.com/TU_USUARIO/patitas-motor.git
git push -u origin main
```

Si ya existe un remoto, revisa primero con `git remote -v` para evitar agregarlo dos veces.
