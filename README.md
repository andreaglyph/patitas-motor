# Motor Patitas v0.1

Proyecto de práctica en JavaScript que representa los historiales clínicos de una veterinaria mediante listas simplemente enlazadas. Cada nodo contiene una atención y una referencia al siguiente nodo. El registro administra un historial independiente por mascota.

## Requisitos

- Node.js 18 o superior.
- Git (opcional, para el control de versiones).

No se necesitan dependencias externas.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   └── operaciones.js
├── bitacora.md
└── README.md
```

## Cómo ejecutar

Desde la carpeta raíz del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/operaciones.js
node src/reporte.js
```

El reporte presenta las atenciones, la cantidad de registros, el costo total y la última vacunación registrada para Lola, Toby y Mía.

## Estructuras y clases

- `Nodo`: almacena `dato` y `siguiente`.
- `ListaEnlazada`: administra `cabeza`, `cola` y `tamanio`. Incluye inserción al inicio y al final, recorrido, conversión a arreglo, búsqueda, inserción después de un nodo y eliminación.
- `RegistroClinico`: utiliza un `Map` para asociar el nombre de cada mascota con su lista enlazada de atenciones.
- `reporte.js`: carga los datos de ejemplo y genera los reportes recorriendo cada historial.

## Resultados esperados

| Mascota | Atenciones | Costo total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

## Control de versiones

El proyecto puede inicializarse y publicarse con Git:

```bash
git init
git add .
git commit -m "feat: implementa motor de historiales clinicos Patitas v0.1"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/patitas-motor.git
git push -u origin main
```

Reemplaza `TU_USUARIO` por tu usuario de GitHub y crea previamente un repositorio público llamado `patitas-motor`.
