const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio++;
    return nuevoNodo;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio++;
    return nuevoNodo;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato, actual);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) this.cola = nuevoNodo;

        this.tamanio++;
        return true;
      }

      actual = actual.siguiente;
    }

    return false;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) this.cola = anterior;

        this.tamanio--;
        if (this.tamanio === 0) {
          this.cabeza = null;
          this.cola = null;
        }

        actual.siguiente = null;
        return actual.dato;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  tamanioRecursivo() {
    const contar = (nodo) => nodo === null ? 0 : 1 + contar(nodo.siguiente);
    return contar(this.cabeza);
  }

  costoTotalRecursivo(extraerCosto) {
    const sumar = (nodo) => {
      if (nodo === null) return 0;
      return extraerCosto(nodo.dato) + sumar(nodo.siguiente);
    };
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const buscar = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscar(nodo.siguiente);
    };
    return buscar(this.cabeza);
  }

  imprimirAlReves(callback = console.log) {
    const recorrer = (nodo) => {
      if (nodo === null) return;
      recorrer(nodo.siguiente);
      callback(nodo.dato);
    };
    recorrer(this.cabeza);
  }
}

module.exports = ListaEnlazada;
