const Recepcion = require('./Recepcion');
const Editor = require('./Editor');
const RegistroClinico = require('./RegistroClinico');

const convertirHora = (hora) => {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
};
const mostrarHora = (minutos) =>
  `${String(Math.floor(minutos / 60)).padStart(2, '0')}:${String(minutos % 60).padStart(2, '0')}`;

const llegadas = [
  { hora: '08:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { hora: '08:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { hora: '08:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { hora: '08:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { hora: '08:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { hora: '08:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { hora: '09:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' }
].map((turno) => ({ ...turno, llegada: convertirHora(turno.hora) }));

function ejecutarSimulacion({ integrarHistoriales = true } = {}) {
  const recepcion = new Recepcion();
  const registro = new RegistroClinico();
  const editor = new Editor(registro);
  const reporte = [];
  const duracion = 20;
  let indiceLlegada = 0;
  let reloj = llegadas[0].llegada;
  let atencionActual = null;
  let finAtencion = Infinity;

  while (indiceLlegada < llegadas.length || !recepcion.estaVacia() || atencionActual) {
    // Primero se termina la consulta que ocupa el consultorio.
    if (atencionActual && finAtencion <= reloj) {
      const terminada = atencionActual;
      const atencion = {
        fecha: 'Sábado',
        hora: mostrarHora(terminada.inicio),
        motivo: terminada.motivo,
        veterinario: 'Equipo médico',
        costo: 0,
        tipo: terminada.tipo
      };

      if (integrarHistoriales) {
        // Error deliberado y reversible en el primer registro: Toby aparece bajo Max.
        if (reporte.length === 0) {
          editor.agregar('Max', atencion);
          editor.deshacer();
        }
        editor.agregar(terminada.mascota, atencion);
      }

      reporte.push({
        mascota: terminada.mascota,
        tipo: terminada.tipo,
        llegada: terminada.hora,
        inicio: mostrarHora(terminada.inicio),
        espera: terminada.inicio - terminada.llegada,
        motivo: terminada.motivo
      });
      atencionActual = null;
      finAtencion = Infinity;
    }

    // Se registran únicamente las mascotas que ya llegaron al reloj actual.
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].llegada <= reloj) {
      recepcion.registrarLlegada(llegadas[indiceLlegada]);
      indiceLlegada++;
    }

    // El consultorio libre toma primero urgencias; no hay interrupción de una consulta iniciada.
    if (!atencionActual && !recepcion.estaVacia()) {
      const turno = recepcion.llamarSiguiente();
      atencionActual = { ...turno, inicio: reloj };
      finAtencion = reloj + duracion;
    }

    if (atencionActual) {
      reloj = finAtencion;
    } else if (indiceLlegada < llegadas.length) {
      reloj = Math.max(reloj, llegadas[indiceLlegada].llegada);
    }
  }

  const promedio = (tipo) => {
    const grupo = reporte.filter((item) => item.tipo === tipo);
    return grupo.length
      ? grupo.reduce((suma, item) => suma + item.espera, 0) / grupo.length
      : 0;
  };

  return { reporte, registro, editor, promedioUrgencias: promedio('Urgencia'), promedioGenerales: promedio('General') };
}

if (require.main === module) {
  const resultado = ejecutarSimulacion();
  console.log('\n=== REPORTE DE ATENCIÓN ===');
  console.log('Mascota | Tipo | Llegada | Inicio | Espera');
  resultado.reporte.forEach((item) => {
    console.log(`${item.mascota} | ${item.tipo} | ${item.llegada} | ${item.inicio} | ${item.espera} min`);
  });
  console.log(`\nEspera promedio urgencias: ${resultado.promedioUrgencias.toFixed(2)} minutos`);
  console.log(`Espera promedio generales: ${resultado.promedioGenerales.toFixed(2)} minutos`);

  console.log('\n=== HISTORIALES CLÍNICOS ===');
  for (const mascota of resultado.registro.obtenerMascotas()) {
    const historial = resultado.registro.obtenerHistorial(mascota);
    console.log(`\n${mascota} (${historial.obtenerTamanio()} atención/es)`);
    historial.recorrer((atencion) => console.log(`${atencion.hora} | ${atencion.motivo} | ${atencion.tipo}`));
  }

  const vacia = new Recepcion();
  const siguiente = vacia.llamarSiguiente();
  console.log(`\nValidación sala vacía: ${siguiente === null ? 'No hay turnos pendientes.' : siguiente.mascota}`);
}

module.exports = { ejecutarSimulacion, llegadas, convertirHora, mostrarHora };
