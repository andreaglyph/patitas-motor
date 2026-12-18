const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  agregarSubcategoriaOftalmologia
} = require('../src/catalogo');
const { ejecutarSimulacion } = require('../src/simulacion');

const ok = (nombre) => console.log(`OK - ${nombre}`);

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
ok('Catálogo original');

const cirugias = catalogo.subcategorias[1];
assert.equal(precioPaquete(cirugias), 702000);
assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
assert.equal(buscarServicio(catalogo, 'Rabia').precio, 45000);
assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 5);
ok('Búsquedas, rutas y rangos');

const extendido = agregarSubcategoriaOftalmologia();
assert.equal(contarServicios(extendido), 10);
assert.equal(profundidad(extendido), 4);
ok('Subcategoría agregada');

const lista = new ListaEnlazada();
lista.agregarAlFinal({ costo: 10 });
lista.agregarAlFinal({ costo: 20 });
lista.agregarAlFinal({ costo: 30 });
assert.equal(lista.tamanioRecursivo(), 3);
assert.equal(lista.costoTotalRecursivo((dato) => dato.costo), 60);
assert.equal(lista.buscarRecursivo((dato) => dato.costo === 20).costo, 20);
let inverso = [];
lista.imprimirAlReves((dato) => inverso.push(dato.costo));
assert.deepEqual(inverso, [30, 20, 10]);
ok('Operaciones recursivas de lista');

const grande = new ListaEnlazada();
try {
  for (let i = 0; i < 100000; i++) grande.agregarAlFinal(i);
  grande.tamanioRecursivo();
  throw new Error('Se esperaba desbordamiento de pila');
} catch (error) {
  assert.equal(error instanceof RangeError, true);
}
ok('Desbordamiento recursivo con 100.000 nodos');

const resultado = ejecutarSimulacion();
assert.equal(resultado.reporte.length, 7);
assert.equal(resultado.registro.obtenerHistorial('Toby').obtenerTamanio(), 1);
assert.equal(resultado.registro.obtenerHistorial('Max').obtenerTamanio(), 1);
ok('Simulación integrada');
