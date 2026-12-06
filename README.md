# 🎨 Pizarra Colaborativa en Tiempo Real (Lite Whiteboard)

Aplicación web de pizarra colaborativa infinita con soporte multiusuario y cursores en vivo, construida desde cero sobre **HTML5 Canvas** y **WebSockets** sin librerías externas de renderizado gráfico.

🔗 **Repositorio del Backend (Servidor WebSockets):** [github.com/TU_USUARIO/TU_REPO_BACKEND](https://github.com/fergarperez/excalidraw-mini-server)

---

## 🎯 Objetivos del Proyecto

El propósito principal de este desarrollo es profundizar en fundamentos de ingeniería de software que van más allá de las aplicaciones CRUD tradicionales:

* **Gráficos 2D y Renderizado Imperativo:** Comprender el ciclo de renderizado de bajo nivel mediante `CanvasRenderingContext2D`, gestión de `devicePixelRatio` y suavizado de trazos mediante curvas de Bézier.
* **Sistemas de Coordenadas (Pan & Zoom):** Desacoplar las coordenadas físicas del navegador (*Screen Space*) de las coordenadas lógicas del lienzo (*World Space*) mediante transformaciones afines 2D.
* **Arquitectura en Tiempo Real:** Diseñar un protocolo de eventos bidireccional eficiente con WebSockets, diferenciando tráfico volátil de alta frecuencia (cursores) de tráfico crítico de estado (trazos).
* **Concurrencia y Consistencia:** Gestionar múltiples usuarios dibujando simultáneamente mediante identificadores únicos generados en cliente (`UUID`) y mantener una fuente de la verdad en memoria en el servidor.
* **Rendimiento en Frontend:** Evitar cuellos de botella en React aislando el estado mutable de alta frecuencia (`useRef` + `requestAnimationFrame`) del ciclo de reconciliación del DOM.

---

## 🛠️ Stack Tecnológico

* **Frontend:** React + TypeScript + Vite
* **Motor Gráfico:** HTML5 nativo (`CanvasRenderingContext2D`)
* **Backend / Tiempo Real:** Node.js + Express + Socket.io ([Ver repositorio](https://github.com/fergarperez/excalidraw-mini-server))
* **Estilos:** Tailwind CSS

---

## 🧠 Arquitectura General

El sistema se divide en tres capas desacopladas entre cliente y servidor:

```text
+-------------------------------------------------------------------+
|                        CLIENTE (Este Repo)                        |
|                                                                   |
|  [Input Events] ---> [World Coords] ---> [Local State (useRef)]   |
|         |                                          |              |
|         v                                          v              |
|  [Socket Client]                         [Canvas Render Loop]     |
+---------|---------------------------------------------------------+
          | (WebSockets: JSON)
          v
+-------------------------------------------------------------------+
|               SERVIDOR (Repo Backend - Node + Sockets)            |
|                                                                   |
|  [Room Manager] ---> [In-Memory State] ---> [Broadcast Engine]    |
+-------------------------------------------------------------------+
```

### Principios de Diseño

1. **Sincronización de Datos, no de Píxeles:** Nunca se transmiten imágenes ni mapas de bits por la red. Se transmiten estructuras vectoriales ligeras (`Stroke[]`) y cada cliente renderiza su propia vista local.
2. **Coordenadas Universales:** Todo evento emitido por red viaja en coordenadas del mundo (`worldX`, `worldY`), garantizando que usuarios con distintos tamaños de pantalla o niveles de zoom vean los elementos exactamente en la misma posición relativa.

---

## 📂 Estructura de este Repositorio (Frontend)

```text
/
├── src/
│   ├── components/     # CanvasBoard, Toolbar, RoomHeader
│   ├── hooks/          # useCanvas, useSocket, useViewport
│   ├── types/          # Definiciones de Stroke, Point, Cursor, Events
│   └── utils/          # Matemáticas 2D (screenToWorld, curvas Bézier, throttle)
├── README.md
└── PROGRESS-TRACKER.md # Hoja de ruta y seguimiento de desarrollo
```

---

## 🚀 Puesta en Marcha (Local)

1. **Clonar y arrancar el servidor WebSocket** desde el [repositorio del backend](https://github.com/TU_USUARIO/TU_REPO_BACKEND):

```bash
git clone [https://github.com/TU_USUARIO/TU_REPO_BACKEND.git](https://github.com/TU_USUARIO/TU_REPO_BACKEND.git)
cd TU_REPO_BACKEND
npm install
npm run dev
```

2. **Instalar dependencias de este cliente y arrancar:**

```bash
npm install
npm run dev
```

---

## 📋 Seguimiento del Desarrollo

Para consultar el desglose detallado de funcionalidades y marcar el avance paso a paso, revisa el archivo [`PROGRESS-TRACKER.md`](./PROGRESS-TRACKER.md).
