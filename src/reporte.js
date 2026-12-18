const RegistroClinico = require('./RegistroClinico');

const registro = new RegistroClinico();

const atenciones = [
  { mascota: 'Lola (gata)', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Lola (gata)', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
  { mascota: 'Lola (gata)', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
  { mascota: 'Toby (perro)', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
  { mascota: 'Toby (perro)', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
  { mascota: 'Toby (perro)', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Mía (gata)', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
  { mascota: 'Mía (gata)', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 }
];

for (const registroAtencion of atenciones) {
  const { mascota, ...atencion } = registroAtencion;
  registro.registrarAtencion(mascota, atencion);
}

const formatoPesos = (valor) => `$${valor.toLocaleString('es-CO')}`;

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;
  let cantidad = 0;

  console.log(`\n=== ${mascota} ===`);
  historial.recorrer((atencion) => {
    cantidad++;
    total += atencion.costo;
    console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatoPesos(atencion.costo)}`);
  });

  const ultimaVacunacion = historial.buscar((atencion) =>
    atencion.motivo.toLowerCase().includes('vacunación')
  );

  console.log(`Número de atenciones: ${cantidad}`);
  console.log(`Costo total: ${formatoPesos(total)}`);
  console.log(`Última vacunación: ${ultimaVacunacion ? `${ultimaVacunacion.fecha} - ${ultimaVacunacion.motivo}` : 'sin registro'}`);
}
