const Nodo = require('./Nodo');

// Se usan nodos para que apilar y desapilar no desplacen elementos.
class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
    return dato;
  }

  desapilar() {
    if (this.estaVacia()) return null;
    const nodo = this.tope;
    this.tope = nodo.siguiente;
    nodo.siguiente = null;
    this.cantidad--;
    return nodo.dato;
  }

  verTope() {
    return this.tope === null ? null : this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
