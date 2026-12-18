const assert = require('node:assert/strict');
const Nodo = require('../src/Nodo');

const primera = new Nodo({ fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
const segunda = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const tercera = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

primera.siguiente = segunda;
segunda.siguiente = tercera;
const cabeza = primera;

let actual = cabeza;
let total = 0;
let cantidad = 0;

while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString('es-CO')}`);
  total += costo;
  cantidad++;
  actual = actual.siguiente;
}

console.log(`Costo total: $${total.toLocaleString('es-CO')}`);
assert.equal(cantidad, 3);
assert.equal(total, 275000);

console.log('\nPrueba de enlace perdido:');
primera.siguiente = null;
actual = cabeza;
let nodosAlcanzados = 0;
while (actual !== null) {
  nodosAlcanzados++;
  actual = actual.siguiente;
}
console.log(`Nodos alcanzables desde cabeza: ${nodosAlcanzados}`);
assert.equal(nodosAlcanzados, 1);
console.log('Pruebas del MiniReto 1 correctas.');
