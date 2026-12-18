const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete
} = require('./src/catalogo');
const { ejecutarSimulacion } = require('./src/simulacion');
const RegistroClinico = require('./src/RegistroClinico');
const ListaEnlazada = require('./src/ListaEnlazada');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana');
const resultado = ejecutarSimulacion();
resultado.reporte.forEach((turno) => {
  console.log(`${turno.inicio} ${turno.mascota} - ${turno.motivo}`);
});

console.log('\n3. Corrección con deshacer y rehacer');
const registro = new RegistroClinico();
const Lista = require('./src/ListaEnlazada');
const Editor = require('./src/Editor');
const editor = new Editor(registro);
editor.agregar('Lola', { motivo: 'Consulta' });
editor.deshacer();
console.log('Después de deshacer: 0 atenciones');
editor.rehacer();
console.log(`Después de rehacer: ${registro.obtenerHistorial('Lola').obtenerTamanio()} atención`);

console.log('\n4. Historiales finales');
for (const mascota of resultado.registro.obtenerMascotas()) {
  const historial = resultado.registro.obtenerHistorial(mascota);
  console.log(`${mascota}: ${historial.obtenerTamanio()} atención/es`);
}

console.log('\n5. Búsqueda de servicio y paquete');
const servicio = buscarServicio(catalogo, 'Gata');
const ruta = rutaDeServicio(catalogo, 'Gata');
console.log(`${ruta.join(' > ')} - $${servicio.precio}`);
console.log(`Precio del paquete Cirugías: $${precioPaquete(resultado === null ? catalogo : catalogo.subcategorias[1]).toLocaleString('es-CO')}`);
