const assert = require('node:assert/strict');
const Recepcion = require('../src/Recepcion');
const { ejecutarSimulacion } = require('../src/simulacion');

const recepcionVacia = new Recepcion();
assert.equal(recepcionVacia.llamarSiguiente(), null);

const resultado = ejecutarSimulacion();
assert.deepEqual(resultado.reporte.map((x) => x.mascota), [
  'Toby', 'Luna', 'Kira', 'Rocky', 'Max', 'Simón', 'Nala'
]);
assert.deepEqual(resultado.reporte.map((x) => x.inicio), [
  '08:00', '08:20', '08:40', '09:00', '09:20', '09:40', '10:00'
]);
assert.deepEqual(resultado.reporte.map((x) => x.espera), [0, 10, 15, 0, 75, 80, 80]);
assert.equal(resultado.promedioUrgencias, 25 / 3);
assert.equal(resultado.promedioGenerales, 235 / 4);
assert.equal(resultado.registro.obtenerMascotas().length, 7);
assert.equal(resultado.registro.obtenerHistorial('Max').obtenerTamanio(), 1);
assert.equal(resultado.registro.obtenerHistorial('Toby').obtenerTamanio(), 1);
assert.equal(resultado.registro.obtenerHistorial('Max').buscar((a) => a.motivo === 'Control de vacunas'), null);
console.log('Simulación, prioridad, esperas, historiales y sala vacía aprobados.');
