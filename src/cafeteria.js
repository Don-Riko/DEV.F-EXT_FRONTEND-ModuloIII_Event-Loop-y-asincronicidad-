// src/cafeteria.js
// -----------------------------------------------------------------------------
// MÓDULO DE LÓGICA
// Simula el ciclo de vida de los pedidos de una cafetería de forma ASINCRÓNICA.
// Usa setTimeout (diferir trabajo), Promises (representar la finalización) y
// async/await (esperar el resultado). Escrito con ECMAScript (ES6+).
// -----------------------------------------------------------------------------

// Estados posibles de un pedido.
export const ESTADOS = {
  EN_PROCESO: "En Proceso",
  COMPLETADO: "Completado",
};

// Bebidas disponibles (para asignar una al azar a cada pedido) — extra.
export const BEBIDAS = [
  "Espresso",
  "Cappuccino",
  "Latte",
  "Americano",
  "Mocha",
  "Té chai",
  "Chocolate caliente",
];

// Contador para generar identificadores únicos de pedido.
let contadorId = 0;

/**
 * Crea un nuevo pedido con un identificador único y estado inicial "En Proceso".
 * @param {string} [bebida] - Bebida del pedido (si no se indica, se elige al azar).
 * @returns {{id: number, bebida: string, status: string}}
 */
export const crearPedido = (bebida) => {
  contadorId += 1;
  const elegida =
    bebida ?? BEBIDAS[Math.floor(Math.random() * BEBIDAS.length)];
  return { id: contadorId, bebida: elegida, status: ESTADOS.EN_PROCESO };
};

/**
 * Devuelve una Promise que se resuelve tras `ms` milisegundos (setTimeout).
 * Es el bloque asíncrono básico reutilizable.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export const esperar = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Calcula un tiempo de preparación aleatorio (en ms) dentro de un rango.
 * @param {number} [min=1500]
 * @param {number} [max=5000]
 * @returns {number}
 */
export const tiempoDePreparacion = (min = 1500, max = 5000) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Prepara un pedido de forma asíncrona: espera el tiempo simulado (Promise +
 * setTimeout) y luego lo marca como "Completado". Usa async/await.
 * @param {object} pedido - Pedido a preparar (se muta su `status`).
 * @param {number} [ms] - Tiempo de preparación; si no se indica, es aleatorio.
 * @returns {Promise<object>} El pedido ya completado.
 */
export const prepararPedido = async (pedido, ms = tiempoDePreparacion()) => {
  // Esperamos el tiempo de preparación sin bloquear el hilo (Event Loop).
  await esperar(ms);

  // La preparación terminó: actualizamos el estado.
  pedido.status = ESTADOS.COMPLETADO;
  return pedido;
};

/**
 * Procesa varios pedidos EN PARALELO y espera a que todos terminen.
 * Demuestra cómo el Event Loop maneja múltiples tareas asíncronas a la vez.
 * @param {object[]} pedidos
 * @returns {Promise<object[]>}
 */
export const prepararTodos = (pedidos) =>
  Promise.all(pedidos.map((pedido) => prepararPedido(pedido)));

// Reinicia el contador de IDs (útil para pruebas / demos).
export const reiniciarContador = () => {
  contadorId = 0;
};
