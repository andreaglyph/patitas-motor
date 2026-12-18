const Cola = require('./Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') return this.urgencias.encolar(turno);
    if (turno.tipo === 'General') return this.generales.encolar(turno);
    throw new Error(`Tipo de turno no válido: ${turno.tipo}`);
  }

  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) return this.urgencias.desencolar();
    if (!this.generales.estaVacia()) return this.generales.desencolar();
    return null;
  }

  estaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }
}

module.exports = Recepcion;
