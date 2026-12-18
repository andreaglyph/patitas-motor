const assert = require('node:assert/strict');
const Pila = require('../src/Pila');
const Editor = require('../src/Editor');
const RegistroClinico = require('../src/RegistroClinico');

const pila = new Pila();
assert.equal(pila.desapilar(), null);
pila.apilar('A'); pila.apilar('B');
assert.equal(pila.verTope(), 'B');
assert.equal(pila.desapilar(), 'B');
assert.equal(pila.desapilar(), 'A');
assert.equal(pila.estaVacia(), true);

const registro = new RegistroClinico();
const editor = new Editor(registro);
const A = { id: 'A', motivo: 'Atención A' };
const B = { id: 'B', motivo: 'Atención B' };
const C = { id: 'C', motivo: 'Atención C' };
const ids = () => (registro.obtenerHistorial('Lola')?.aArreglo() || []).map((x) => x.id);
const estado = (esperado, paso) => assert.deepEqual(ids(), esperado, `Paso ${paso}`);

editor.agregar('Lola', A); estado(['A'], 1);
editor.agregar('Lola', B); estado(['A', 'B'], 2);
assert.equal(editor.eliminar('Lola', (x) => x.id === 'A'), A); estado(['B'], 3);
editor.deshacer(); estado(['A', 'B'], 4);
editor.deshacer(); estado(['A'], 5);
editor.rehacer(); estado(['A', 'B'], 6);
editor.agregar('Lola', C); estado(['A', 'B', 'C'], 7);
assert.equal(editor.rehacer(), null); estado(['A', 'B', 'C'], 8);
assert.equal(editor.deshacerPila.tamanio(), 3);
assert.equal(editor.rehacerPila.tamanio(), 0);
console.log('Pila LIFO y secuencia de ocho pasos de deshacer/rehacer aprobadas.');
