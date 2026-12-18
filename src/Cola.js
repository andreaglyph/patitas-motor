const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this.cantidad++;
    return nuevo;
  }

  desencolar() {
    if (this.estaVacia()) return null;
    const nodo = this.frente;
    this.frente = nodo.siguiente;
    nodo.siguiente = null;
    this.cantidad--;
    if (this.cantidad === 0) this.final = null;
    return nodo.dato;
  }

  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;
