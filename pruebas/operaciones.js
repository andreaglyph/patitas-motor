const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

const crearLista = () => {
  const lista = new ListaEnlazada();
  [1, 2, 3].forEach((id) => lista.agregarAlFinal({ id }));
  return lista;
};
const ids = (lista) => lista.aArreglo().map((item) => item.id);
const verificar = (lista, esperados) => {
  assert.deepEqual(ids(lista), esperados);
  assert.equal(lista.obtenerTamanio(), esperados.length);
  assert.equal(lista.estaVacia(), esperados.length === 0);
  if (esperados.length === 0) {
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
  } else {
    assert.equal(lista.cabeza.dato.id, esperados[0]);
    assert.equal(lista.cola.dato.id, esperados[esperados.length - 1]);
    assert.equal(lista.cola.siguiente, null);
  }
};

// Buscar existente e inexistente.
const busqueda = crearLista();
assert.equal(busqueda.buscar((item) => item.id === 2).id, 2);
assert.equal(busqueda.buscar((item) => item.id === 9), null);

// Insertar después de un nodo intermedio y después de la cola.
assert.equal(busqueda.insertarDespuesDe((item) => item.id === 2, { id: 8 }), true);
verificar(busqueda, [1, 2, 8, 3]);
assert.equal(busqueda.insertarDespuesDe((item) => item.id === 3, { id: 4 }), true);
verificar(busqueda, [1, 2, 8, 3, 4]);
assert.equal(busqueda.cola.dato.id, 4);
assert.equal(busqueda.insertarDespuesDe((item) => item.id === 99, { id: 5 }), false);

// Eliminar en lista vacía.
const vacia = new ListaEnlazada();
assert.equal(vacia.eliminar((item) => item.id === 1), null);
verificar(vacia, []);

// Eliminar el único nodo.
const unica = new ListaEnlazada();
unica.agregarAlFinal({ id: 1 });
assert.equal(unica.eliminar((item) => item.id === 1).id, 1);
verificar(unica, []);

// Eliminar la cabeza.
const cabeza = crearLista();
assert.equal(cabeza.eliminar((item) => item.id === 1).id, 1);
verificar(cabeza, [2, 3]);

// Eliminar un nodo intermedio.
const intermedia = crearLista();
assert.equal(intermedia.eliminar((item) => item.id === 2).id, 2);
verificar(intermedia, [1, 3]);

// Eliminar la cola.
const cola = crearLista();
assert.equal(cola.eliminar((item) => item.id === 3).id, 3);
verificar(cola, [1, 2]);

// Eliminar algo que no existe no modifica la lista.
const inexistente = crearLista();
assert.equal(inexistente.eliminar((item) => item.id === 99), null);
verificar(inexistente, [1, 2, 3]);

console.log('Búsqueda, inserción y los casos borde de eliminación pasaron correctamente.');
