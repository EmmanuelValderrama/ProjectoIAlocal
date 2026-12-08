# LEEME

> Léeme antes de tocar nada. Este archivo explica cómo está organizada la carpeta y cómo se trabaja en ella.

## Qué es esta carpeta

Aquí se documenta la ejecución de un **servidor de IA local**: una laptop con Ubuntu que ejecuta modelos mediante Ollama, un backend propio con FastAPI, y una Raspberry Pi que publica la interfaz y la API por HTTPS con Nginx Proxy Manager y DuckDNS.

La carpeta **no es el código del servidor**. Es el cuaderno de trabajo del proyecto: guarda los documentos de referencia, el material de partida y una **bitácora de avance con evidencias**, escrita al cerrar cada fase del plan.

El plan completo, con las 17 fases y sus criterios de aceptación, está en `referencias/Plan_de_implementacion_de_un_servidor_de_IA_local.md`. El estado actual del proyecto (IPs, puertos, hardware, servicios) se lleva en `salidas/Datos_y_notas_del_proyecto.md`.

Quién lo usa: el dueño del proyecto y cualquier persona o agente que lo retome. Por eso todo lo importante debe quedar escrito, con fecha y con las pruebas que lo demuestran.

## Qué hay en cada subcarpeta

### `entradas/`

Material bruto que aporta el dueño del proyecto: fotos del hardware, documentación descargada, apuntes y notas. Es la materia prima; aquí no se corrige ni se completa nada.

### `referencias/`

Documentos que se leen pero no se modifican:

- `Plan_de_implementacion_de_un_servidor_de_IA_local.md`: la hoja de ruta por fases.
- `media/`: las ilustraciones del plan (`image1.png`, `image2.png`).

Si un documento de referencia se queda obsoleto, no se edita: se anota la discrepancia en la bitácora.

### `salidas/`

Todo lo que producimos al trabajar:

- **Bitácora por fase**, con el nombre `AAAA-MM-DD-fase-NN-nombre-descriptivo.md`. Cada entrada recoge qué se hizo, qué comandos se ejecutaron, qué salidas se obtuvieron, qué pruebas pasaron, qué problemas aparecieron y qué queda pendiente.
- `Datos_y_notas_del_proyecto.md`: ficha viva con los datos reales del proyecto. Se actualiza después de cada fase.

### Raíz de la carpeta

- `LEEME.md`: este archivo.
- `README.md`: presentación del proyecto para GitHub. No es la bitácora.
- `.git/`: historial de versiones. No se manipula a mano.

## Reglas para trabajar aquí

1. **`entradas/` y `referencias/` son de solo lectura.** Se pueden abrir, citar y copiar, pero no modificar, renombrar ni completar. Lo que haya que corregir se anota en `salidas/`.
2. **Todo lo nuevo se guarda en `salidas/`.** Ahí van las entradas de bitácora, los resultados de las fases y la ficha de datos actualizada.
3. **Los archivos nuevos se nombran `AAAA-MM-DD-nombre-descriptivo`.** Ejemplo: `2026-12-08-fase-01-inventario-laptop.md`. Sin espacios, en minúsculas y con guiones; se permite `.md`, `.png`, `.txt` u otra extensión al final.
4. **Preguntar antes de borrar.** No se elimina ni se sobrescribe nada sin autorización explícita. Tampoco se mueven archivos ya colocados.
5. **No inventar datos.** Si falta la IP, la versión, el modelo o cualquier otro valor, se escribe `Pendiente` y se pregunta. Nunca se rellena un hueco con un valor supuesto.
6. **Una entrada de bitácora al cerrar cada fase.** No se escribe la fase antes de terminarla. Si la fase queda a medias, se registra como avance parcial con lo verificado y lo que falta.
7. **Las evidencias se pegan como texto** (salidas de comandos, mensajes de error, resultados de pruebas). Las capturas de pantalla solo si aportan algo que el texto no puede mostrar.
8. **Nada de secretos.** Contraseñas, tokens y API Keys no se escriben aquí. Solo se anota dónde están guardados.
9. **No se toca `.git/` a mano** ni se reescribe el historial sin autorización.
10. **Si hay duda, se pregunta.** Es preferible detenerse a suponer.

## Glosario

### Equipos y red

| Término | Significado |
|---|---|
| **laptop** / **servidor** | El portátil con Ubuntu que ejecuta Ollama y FastAPI. |
| **Raspberry** / **Pi** | La Raspberry Pi que sirve como puerta de entrada HTTPS y sirve la interfaz. |
| **LAN** | Red local de casa. |
| **WAN** | La conexión hacia Internet del proveedor. |
| **IP LAN** | Dirección privada del equipo dentro de la red de casa. |
| **DHCP** | Servicio del router que reparte direcciones IP. Una «reserva DHCP» fija siempre la misma IP a un equipo. |
| **SSH** | Acceso remoto por terminal a otro equipo. |
| **CGNAT** | Cuando el proveedor comparte una IP pública entre varios clientes. Impide que las conexiones entrantes lleguen al router; hay que detectarlo antes de publicar servicios. |

### Software y servicios

| Término | Significado |
|---|---|
| **Ollama** | Programa que descarga y ejecuta modelos de IA en el propio equipo. Escucha en `127.0.0.1:11434` y nunca se publica. |
| **FastAPI** | Framework de Python con el que se programa el backend propio. |
| **backend** | Programa intermedio que recibe las peticiones, las valida, habla con Ollama y guarda los datos. |
| **frontend** / **interfaz** | La página web propia del chat. No se usa Open WebUI. |
| **API** | Interfaz de programación: conjunto de rutas HTTP con las que un programa habla con otro. |
| **API Key** | Clave secreta que autoriza a un cliente externo a usar la API. Va en la cabecera `Authorization: Bearer ...`. |
| **SQLite** | Base de datos en un solo archivo; guarda conversaciones y feedback. |
| **Docker** | Sistema de contenedores; en este proyecto sirve Nginx y Nginx Proxy Manager en la Raspberry. |
| **systemd** | Gestor de servicios de Linux; arranca Ollama y el backend al encender el equipo. |
| **UFW** | Cortafuegos de Ubuntu; decide qué puertos y desde qué IPs se aceptan conexiones. |
| **Nginx Proxy Manager (NPM)** | Panel que recibe los dominios y los reenvía al servicio correspondiente, gestionando HTTPS. |
| **DuckDNS** | Servicio gratuito de DNS dinámico que mantiene el dominio apuntando a la IP pública de casa. |
| **WireGuard** | VPN para entrar de forma privada a la red de casa. |
| **NDJSON** | Formato de respuesta en el que cada línea es un objeto JSON; se usa para transmitir la respuesta por partes. |
| **SSE** | *Server-Sent Events*: otra forma de enviar la respuesta por partes al navegador. |
| **TLS / HTTPS** | Cifrado del tráfico web. HTTPS es HTTP sobre TLS. |
| **CORS** | Regla del navegador que limita qué dominio puede llamar a la API. |

### IA y datos

| Término | Significado |
|---|---|
| **IA** | Inteligencia artificial. |
| **LLM** | *Large Language Model*: modelo de lenguaje grande, el que genera las respuestas. |
| **modelo** | El archivo de IA que Ollama ejecuta. Se elige según la RAM y la VRAM disponibles. |
| **RAM** | Memoria principal del equipo. |
| **GPU** | Tarjeta gráfica; acelera la generación de respuestas. |
| **VRAM** | Memoria de la GPU. |
| **CPU** | Procesador; también puede ejecutar el modelo, más lento. |
| **cuantización** | Versión comprimida de un modelo, con menos precisión y menos memoria. |
| **contexto** | Texto previo que el modelo tiene en cuenta al responder. |
| **streaming** | Enviar la respuesta por fragmentos mientras se genera, en lugar de esperar al final. |
| **RAG** | *Retrieval-Augmented Generation*: el modelo consulta documentos revisados antes de responder. |
| **LoRA / QLoRA** | Técnicas de ajuste fino de un modelo con poco hardware. |
| **DPO** | *Direct Preference Optimization*: método para ajustar un modelo según preferencias (qué respuesta se prefiere). |
| **feedback** | Valoración de una respuesta: pulgar arriba/abajo más un comentario opcional, guardada ligada a ese mensaje. |
| **MVP** | *Minimum Viable Product*: la primera versión mínima que ya funciona. |

### Trabajo del proyecto

| Término | Significado |
|---|---|
| **fase** | Cada uno de los 17 bloques del plan, con su resultado y sus criterios de aceptación. |
| **bitácora** | Registro fechado de lo que se hizo en cada fase y de las pruebas que lo demuestran. |
| **evidencia** | Salida de un comando, captura o resultado que demuestra que algo funciona. |
| **criterio de aceptación** | Condición que debe cumplirse para dar una fase por terminada. |
| **Pendiente** | Valor que aún no se conoce. No significa «cero» ni «no aplica». |
