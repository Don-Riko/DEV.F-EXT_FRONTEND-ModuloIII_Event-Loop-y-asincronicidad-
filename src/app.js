// src/app.js
// -----------------------------------------------------------------------------
// CAPA DE DEMOSTRACIÓN POR CONSOLA (punto de entrada Node)
// Muestra el flujo asíncrono del simulador de pedidos usando la lógica de
// cafeteria.js (Promise + setTimeout + async/await).
// Ejecutar con: `npm start` o `node src/app.js`
// -----------------------------------------------------------------------------

import {
  crearPedido,
  prepararPedido,
  prepararTodos,
  ESTADOS,
} from "./cafeteria.js";

// Marca de tiempo relativa para ver el orden de finalización.
const inicio = Date.now();
const t = () => `+${((Date.now() - inicio) / 1000).toFixed(2)}s`;

const iniciarApp = async () => {
  console.log("☕ Simulador de pedidos — demo asíncrona\n");

  // 1) Un pedido individual con async/await.
  console.log("1️⃣  Pedido individual (async/await):");
  const pedido = crearPedido("Latte");
  console.log(`   [${t()}] Pedido #${pedido.id} (${pedido.bebida}) → ${pedido.status}`);
  await prepararPedido(pedido, 1200);
  console.log(`   [${t()}] Pedido #${pedido.id} (${pedido.bebida}) → ${pedido.status}`);

  // 2) Varios pedidos EN PARALELO: el Event Loop los completa según su timer.
  console.log("\n2️⃣  Varios pedidos en paralelo (setTimeout + Promise):");
  const pedidos = [
    crearPedido("Espresso"),
    crearPedido("Cappuccino"),
    crearPedido("Mocha"),
  ];

  // Cada pedido se completa por separado (tiempos aleatorios distintos).
  pedidos.forEach((p) => {
    console.log(`   [${t()}] Pedido #${p.id} (${p.bebida}) → ${p.status}`);
    prepararPedido(p).then((listo) =>
      console.log(
        `   [${t()}] ✅ Pedido #${listo.id} (${listo.bebida}) → ${listo.status}`
      )
    );
  });

  // Esperamos a que TODOS terminen con Promise.all para el mensaje final.
  await prepararTodos(pedidos);
  const todosListos = pedidos.every((p) => p.status === ESTADOS.COMPLETADO);
  console.log(`\n🏁 [${t()}] ¿Todos los pedidos completados? ${todosListos ? "Sí" : "No"}`);
};

iniciarApp();
