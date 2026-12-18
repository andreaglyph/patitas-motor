const assert = require('node:assert/strict');
const Cola = require('../src/Cola');

const cola = new Cola();
const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Luis', horaLlegada: '08:05', motivo: 'Cojera' },
  { mascota: 'Mía', tutor: 'Sara', horaLlegada: '08:10', motivo: 'Control' },
  { mascota: 'Max', tutor: 'Juan', horaLlegada: '08:15', motivo: 'Piel' },
  { mascota: 'Luna', tutor: 'Eva', horaLlegada: '08:20', motivo: 'Urgencia' }
];

assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);
turnos.forEach((turno) => cola.encolar(turno));
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente().mascota, 'Lola');
assert.deepEqual(
  turnos.map(() => cola.desencolar().mascota),
  ['Lola', 'Toby', 'Mía', 'Max', 'Luna']
);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);
console.log('Cola: cinco turnos FIFO y casos de cola vacía aprobados.');

// Comparación solicitada: cargar 100.000 turnos y luego retirarlos.
const cantidad = 100000;
const datos = Array.from({ length: cantidad }, (_, id) => ({ id }));
const colaNodos = new Cola();
console.time('Cola enlazada - 100.000 encolar');
for (const dato of datos) colaNodos.encolar(dato);
console.timeEnd('Cola enlazada - 100.000 encolar');
console.time('Cola enlazada - 100.000 desencolar');
while (!colaNodos.estaVacia()) colaNodos.desencolar();
console.timeEnd('Cola enlazada - 100.000 desencolar');

const arreglo = [];
console.time('Arreglo - 100.000 push');
for (const dato of datos) arreglo.push(dato);
console.timeEnd('Arreglo - 100.000 push');
console.time('Arreglo - 100.000 shift');
while (arreglo.length > 0) arreglo.shift();
console.timeEnd('Arreglo - 100.000 shift');
