// src/ui.js
// -----------------------------------------------------------------------------
// CAPA DE INTERACCIÓN WEB (navegador)
// Conecta el DOM con la lógica de cafeteria.js. Es la contraparte web de
// `app.js`. Reutiliza el MISMO módulo y actualiza el estado de cada pedido en
// tiempo real (En Proceso -> Completado) usando Promises + async/await.
// -----------------------------------------------------------------------------

import {
  crearPedido,
  esperar,
  tiempoDePreparacion,
  ESTADOS,
} from "./cafeteria.js";

// Referencias al DOM.
const orderList = document.getElementById("orderList");
const addOrderBtn = document.getElementById("addOrderBtn");
const add3Btn = document.getElementById("add3Btn");
const clearBtn = document.getElementById("clearBtn");
const contProceso = document.getElementById("cont-proceso");
const contCompletados = document.getElementById("cont-completados");
const contTotal = document.getElementById("cont-total");

// Mensaje mostrado cuando no hay pedidos.
const VACIO = '<p class="vacio">Aún no hay pedidos. Pulsa «Agregar Pedido» para empezar ☕</p>';

// Inicializa el estado vacío.
if (orderList.childElementCount === 0) {
  orderList.innerHTML = VACIO;
}

// Actualiza los contadores leyendo el DOM.
const actualizarContadores = () => {
  const items = orderList.querySelectorAll("li.pedido");
  const completados = orderList.querySelectorAll("li.pedido.completado").length;
  contTotal.textContent = items.length;
  contCompletados.textContent = completados;
  contProceso.textContent = items.length - completados;
};

// 2.2 — Actualización visual: crea el elemento del pedido en la lista.
const agregarPedidoUI = (pedido) => {
  // Quitamos el mensaje de "vacío" si estaba presente.
  const vacio = orderList.querySelector(".vacio");
  if (vacio) orderList.innerHTML = "";

  const li = document.createElement("li");
  li.className = "pedido";
  li.id = `order-${pedido.id}`;
  li.innerHTML = `
    <div class="pedido-cabecera">
      <span class="pedido-titulo">
        Pedido #${pedido.id}
        <span class="pedido-bebida">${pedido.bebida}</span>
      </span>
      <span class="estado en-proceso">${pedido.status}</span>
    </div>
    <div class="progreso"><div class="barra-int"></div></div>`;
  orderList.appendChild(li);
  actualizarContadores();
};

// 2.2 — Actualiza el estado visual del pedido a "Completado".
const marcarCompletado = (pedido) => {
  const li = document.getElementById(`order-${pedido.id}`);
  if (!li) return;
  li.classList.add("completado");
  const estado = li.querySelector(".estado");
  estado.className = "estado completado";
  estado.textContent = pedido.status;
  actualizarContadores();
};

// Anima la barra de progreso durante el tiempo de preparación (feedback visual).
const animarProgreso = (pedido, duracion) => {
  const li = document.getElementById(`order-${pedido.id}`);
  if (!li) return;
  const barra = li.querySelector(".barra-int");
  const inicio = performance.now();

  const tick = (ahora) => {
    // Si el pedido ya se completó, dejamos que el CSS ponga la barra al 100%.
    if (li.classList.contains("completado")) return;
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    barra.style.width = `${progreso * 100}%`;
    if (progreso < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// 2.3 + 3.3 — Procesa un pedido de forma asíncrona (Promise + setTimeout) y
// actualiza el estado con async/await.
const procesarPedido = async (pedido) => {
  const duracion = tiempoDePreparacion();
  animarProgreso(pedido, duracion);

  // Esperamos el tiempo de preparación sin bloquear la interfaz (Event Loop).
  await esperar(duracion);

  // La preparación terminó: actualizamos el modelo y la vista.
  pedido.status = ESTADOS.COMPLETADO;
  marcarCompletado(pedido);
};

// 3 — Al agregar un pedido: se crea con id único, se muestra "En Proceso" y se procesa.
const agregarYProcesar = () => {
  const pedido = crearPedido();
  agregarPedidoUI(pedido);
  procesarPedido(pedido); // asíncrono: no bloquea, permite seguir agregando
};

// Eventos.
addOrderBtn.addEventListener("click", agregarYProcesar);
add3Btn.addEventListener("click", () => {
  // Tres pedidos "a la vez": el Event Loop los completará de forma independiente.
  agregarYProcesar();
  agregarYProcesar();
  agregarYProcesar();
});
clearBtn.addEventListener("click", () => {
  orderList.querySelectorAll("li.pedido.completado").forEach((li) => li.remove());
  if (orderList.childElementCount === 0) orderList.innerHTML = VACIO;
  actualizarContadores();
});
