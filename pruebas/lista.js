const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

const dato = (id) => ({ id });

// Caso 1: agregar al final en lista vacía.
const caso1 = new ListaEnlazada();
caso1.agregarAlFinal(dato(1));
assert.equal(caso1.cabeza, caso1.cola);
assert.equal(caso1.obtenerTamanio(), 1);
assert.deepEqual(caso1.aArreglo().map((item) => item.id), [1]);

// Caso 2: agregar al final cuando ya hay un nodo.
caso1.agregarAlFinal(dato(2));
assert.equal(caso1.cabeza.dato.id, 1);
assert.equal(caso1.cola.dato.id, 2);
assert.equal(caso1.obtenerTamanio(), 2);
assert.deepEqual(caso1.aArreglo().map((item) => item.id), [1, 2]);

// Caso 3: agregar al final cuando hay varios nodos.
caso1.agregarAlFinal(dato(3));
assert.equal(caso1.cola.dato.id, 3);
assert.equal(caso1.obtenerTamanio(), 3);
assert.deepEqual(caso1.aArreglo().map((item) => item.id), [1, 2, 3]);

// Caso 4: agregar al inicio en lista vacía.
const caso4 = new ListaEnlazada();
caso4.agregarAlInicio(dato(2));
assert.equal(caso4.cabeza, caso4.cola);
assert.equal(caso4.obtenerTamanio(), 1);
assert.deepEqual(caso4.aArreglo().map((item) => item.id), [2]);

// Caso 5: agregar al inicio cuando hay un nodo.
caso4.agregarAlInicio(dato(1));
assert.equal(caso4.cabeza.dato.id, 1);
assert.equal(caso4.cola.dato.id, 2);
assert.equal(caso4.obtenerTamanio(), 2);
assert.deepEqual(caso4.aArreglo().map((item) => item.id), [1, 2]);

// Caso 6: agregar al inicio cuando hay varios nodos.
caso4.agregarAlFinal(dato(3));
caso4.agregarAlInicio(dato(0));
assert.equal(caso4.cabeza.dato.id, 0);
assert.equal(caso4.cola.dato.id, 3);
assert.equal(caso4.obtenerTamanio(), 4);
assert.deepEqual(caso4.aArreglo().map((item) => item.id), [0, 1, 2, 3]);

console.log('Los seis casos de inserción pasaron correctamente.');
