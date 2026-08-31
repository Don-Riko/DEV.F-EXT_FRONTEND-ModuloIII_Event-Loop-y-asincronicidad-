# ☕ Cafetería — Simulador de Pedidos (Event Loop y Asincronicidad)

Proyecto del **Módulo III (Frontend)** de DEV.F. Es una **simulación interactiva** de una cafetería
que recibe pedidos y los procesa de forma **asincrónica**, actualizando su estado
(`En Proceso` → `Completado`) en tiempo real. Practica el **Event Loop** y la asincronía con
**`setTimeout`**, **Promises** y **`async/await`**.

El código parte del [gist de ejemplo del sensei](https://gist.github.com/heladio-devf-mx/2c120188609907595b51ed30d5f3f2d0).

## 🌐 Demo en vivo (GitHub Pages)

👉 **https://don-riko.github.io/DEV.F-EXT_FRONTEND-ModuloIII_Event-Loop-y-asincronicidad-/**

## 🧩 El problema

En una cafetería, los clientes hacen pedidos que requieren preparación mientras entran nuevos
pedidos. La interfaz debe:

1. **Recibir** nuevos pedidos (con un identificador único).
2. **Procesar** cada pedido de forma **asincrónica** con un tiempo de preparación simulado.
3. **Actualizar** el estado de cada pedido (`En Proceso` → `Completado`) en tiempo real.

## ⚙️ ¿Cómo se usa la asincronía aquí?

- **`setTimeout`** simula el tiempo de preparación (aleatorio) de cada pedido.
- Una **Promise** representa la finalización del pedido (se resuelve cuando termina el `setTimeout`).
- **`async/await`** espera esa Promise y actualiza el estado del pedido.

Cada pedido se procesa de forma independiente: puedes agregar varios y verás cómo el **Event Loop**
los completa conforme sus temporizadores terminan, sin bloquear la interfaz.

## 📂 Estructura del proyecto

```
.
├── index.html                  # Interfaz web (UI) que se publica en GitHub Pages
├── src/
│   ├── cafeteria.js            # LÓGICA: crear/preparar pedidos (Promise + setTimeout + async/await)
│   ├── app.js                  # Demo por CONSOLA (punto de entrada Node)
│   └── ui.js                   # Interacción WEB (DOM)
├── package.json                # Configuración del proyecto (ESM)
└── .github/workflows/          # Workflow de despliegue a GitHub Pages
```

La lógica (`cafeteria.js`) está **separada** de las capas de interacción (`app.js` para consola e
`index.html` + `ui.js` para el navegador).

## 🚀 Cómo ejecutar

### En el navegador
Abre `index.html` (o visita la demo en GitHub Pages). Pulsa **"Agregar Pedido"** varias veces y
observa cómo cada uno pasa de `En Proceso` a `Completado` de forma independiente.

### En consola con Node.js
```bash
npm start
# o
node src/app.js
```

## 🧠 Conceptos aplicados

- **Event Loop** y modelo asíncrono de JavaScript.
- **`setTimeout`** para diferir trabajo, **Promises** para representar resultados futuros y
  **`async/await`** para escribir código asíncrono legible.
- Arrow functions, `const`/`let`, template literals y módulos (ES6+).

## ✨ Extras añadidos

- **Tiempo de preparación aleatorio** por pedido y bebida asignada al azar.
- Estado intermedio con **cuenta regresiva** y barra de progreso en la UI.
- **Contadores** de pedidos en proceso / completados y opción de **limpiar completados**.
- Demo de consola que procesa varios pedidos en paralelo con `Promise.all`.

## 📜 Licencia

MIT
