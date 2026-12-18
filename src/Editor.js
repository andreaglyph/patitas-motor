const Pila = require('./Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.deshacerPila.apilar({ tipo: 'agregar', mascota, atencion });
    this.rehacerPila = new Pila();
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) return null;
    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }
    if (actual === null) return null;
    const eliminada = historial.eliminar((dato) => dato === actual.dato);
    this.deshacerPila.apilar({
      tipo: 'eliminar',
      mascota,
      atencion: eliminada,
      anterior: anterior === null ? null : anterior.dato
    });
    this.rehacerPila = new Pila();
    return eliminada;
  }

  deshacer() {
    const accion = this.deshacerPila.desapilar();
    if (!accion) return null;

    if (accion.tipo === 'agregar') {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) historial.eliminar((dato) => dato === accion.atencion);
    } else {
      this._restaurar(accion);
    }

    this.rehacerPila.apilar(accion);
    return accion;
  }

  rehacer() {
    const accion = this.rehacerPila.desapilar();
    if (!accion) return null;

    if (accion.tipo === 'agregar') {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) historial.eliminar((dato) => dato === accion.atencion);
    }

    this.deshacerPila.apilar(accion);
    return accion;
  }

  _restaurar(accion) {
    let historial = this.registro.obtenerHistorial(accion.mascota);
    if (!historial) {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
      return;
    }
    if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      const insertado = historial.insertarDespuesDe(
        (dato) => dato === accion.anterior,
        accion.atencion
      );
      if (!insertado) historial.agregarAlFinal(accion.atencion);
    }
  }
}

module.exports = Editor;
