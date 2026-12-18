const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: 'Limpieza dental',
          servicios: [
            { nombre: 'Con anestesia', precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  console.log(`${'  '.repeat(nivel)}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    console.log(`${'  '.repeat(nivel + 1)}- ${servicio.nombre}: $${servicio.precio}`);
  }
  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) return 1;
  let maxima = 0;
  for (const subcategoria of categoria.subcategorias) {
    maxima = Math.max(maxima, profundidad(subcategoria));
  }
  return 1 + maxima;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) return servicio;
  }
  for (const subcategoria of categoria.subcategorias) {
    const encontrado = buscarServicio(subcategoria, nombre);
    if (encontrado !== null) return encontrado;
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) return [categoria.nombre, servicio.nombre];
  }
  for (const subcategoria of categoria.subcategorias) {
    const ruta = rutaDeServicio(subcategoria, nombre);
    if (ruta !== null) return [categoria.nombre, ...ruta];
  }
  return null;
}

function sumarPrecios(categoria) {
  let total = categoria.servicios.reduce((suma, servicio) => suma + servicio.precio, 0);
  for (const subcategoria of categoria.subcategorias) {
    total += sumarPrecios(subcategoria);
  }
  return total;
}

function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) resultado.push(servicio);
  }
  for (const subcategoria of categoria.subcategorias) {
    resultado.push(...serviciosEnRango(subcategoria, min, max));
  }
  return resultado;
}

function agregarSubcategoriaOftalmologia() {
  const especializada = catalogo.subcategorias[0].subcategorias[0];
  if (!especializada.subcategorias.some((item) => item.nombre === 'Oftalmología')) {
    especializada.subcategorias.push({
      nombre: 'Oftalmología',
      servicios: [{ nombre: 'Oftalmología', precio: 120000 }],
      subcategorias: []
    });
  }
  return catalogo;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  agregarSubcategoriaOftalmologia
};
