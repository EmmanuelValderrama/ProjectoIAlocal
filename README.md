# Servidor de IA local

Plan de implementación de un servidor de inteligencia artificial en casa: una laptop con Ubuntu ejecuta los modelos mediante **Ollama**, un backend propio con **FastAPI** gestiona el chat, el historial y el feedback, y una **Raspberry Pi** publica la interfaz y la API mediante **Nginx Proxy Manager**, **DuckDNS** y HTTPS.

**Stack:** Ubuntu · Ollama · FastAPI · SQLite · HTML/CSS/JavaScript · Nginx · Nginx Proxy Manager · DuckDNS · Raspberry Pi

> **Estado:** planificación (diciembre de 2026). Este repositorio contiene el plan técnico; el frontend y el backend propios todavía no se han programado.

---

## Índice

- [Objetivo](#objetivo)
- [Arquitectura](#arquitectura)
- [Componentes](#componentes)
- [Flujo de una conversación](#flujo-de-una-conversación)
- [Funcionalidades previstas](#funcionalidades-previstas)
- [Fases del proyecto](#fases-del-proyecto)
- [Seguridad](#seguridad)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Cómo usar este plan](#cómo-usar-este-plan)
- [Datos pendientes](#datos-pendientes)
- [Referencias](#referencias)

---

## Objetivo

Construir un servidor de IA local que:

1. Ejecute modelos de lenguaje en la laptop, sin depender de servicios en la nube.
2. Ofrezca una **interfaz web propia** (no Open WebUI) con chat, selector de modelos y respuesta progresiva.
3. Permita valorar cada respuesta con **pulgar arriba / pulgar abajo** y un comentario, guardando el feedback ligado al mensaje concreto.
4. Exponga una **API autenticada** para que otros equipos o aplicaciones usen el servidor.
5. Publique la interfaz y la API en Internet mediante **dos subdominios HTTPS** en la Raspberry Pi, sin exponer Ollama ni los puertos administrativos.

El documento completo, con comandos, verificaciones y criterios de aceptación por fase, está en:

**[`referencias/Plan_de_implementacion_de_un_servidor_de_IA_local.md`](referencias/Plan_de_implementacion_de_un_servidor_de_IA_local.md)**

## Arquitectura

![Arquitectura general del servidor de IA](referencias/media/image1.png)

La laptop ejecuta Ollama (solo en `127.0.0.1:11434`) y FastAPI. La Raspberry Pi actúa como puerta de entrada HTTPS y sirve los archivos estáticos de la interfaz desde un contenedor Nginx.

### Publicación externa

![Publicación externa mediante Raspberry Pi y Nginx Proxy Manager](referencias/media/image2.png)

| Servicio | Dominio de ejemplo | Destino en NPM |
|---|---|---|
| Interfaz web | `ia.minube.duckdns.org` | Raspberry Pi, contenedor Nginx (ej. puerto 8084) |
| API de IA | `api.minube.duckdns.org` | Laptop, FastAPI (ej. puerto 8000) |

`minube.duckdns.org` es un nombre de ejemplo: se sustituye por el dominio real registrado en DuckDNS.

## Componentes

| Componente | Función |
|---|---|
| Ubuntu | Sistema operativo del servidor. |
| Ollama | Descarga, administra y ejecuta los modelos locales. |
| Modelo local | Genera las respuestas; su tamaño debe ajustarse a la RAM y VRAM disponibles. |
| Backend con FastAPI | Valida peticiones, se comunica con Ollama y guarda datos. |
| Interfaz web propia | Chat, selector de modelos, historial y feedback (se programará por etapas). |
| SQLite | Guarda conversaciones, valoraciones y comentarios. |
| Autenticación | API Key para clientes externos y sesiones para el navegador. |
| Raspberry Pi + Nginx Proxy Manager | Punto de entrada HTTPS para la interfaz y la API. |
| Nginx en contenedor (Raspberry Pi) | Sirve los archivos estáticos de la interfaz. |
| DuckDNS | Mantiene el dominio apuntando a la IP pública de casa. |

## Flujo de una conversación

1. El usuario escribe un mensaje en la interfaz.
2. La interfaz envía la conversación al backend.
3. FastAPI valida el modelo y el contenido recibido.
4. FastAPI reenvía la petición a la API local de Ollama.
5. Ollama genera la respuesta.
6. FastAPI transmite los fragmentos al navegador.
7. La interfaz muestra la respuesta progresivamente.
8. Al terminar, aparecen los botones de pulgar arriba/abajo; el voto y el comentario opcional se guardan ligados al mensaje.

## Funcionalidades previstas

- Chat propio con respuesta en streaming y opción de detener la generación.
- Consulta y selección de los modelos instalados en Ollama.
- Historial de conversaciones persistente en SQLite.
- Feedback por respuesta (pulgar arriba/abajo + comentario opcional) vinculado al mensaje, al modelo y a la conversación.
- Panel administrativo privado para revisar valoraciones y exportar ejemplos de evaluación.
- API Key para integraciones de servidor a servidor.
- Publicación HTTPS mediante Nginx Proxy Manager y acceso externo probado desde datos móviles.
- Mejora del modelo mediante un proceso controlado: medir, ajustar instrucciones, añadir RAG revisado y, más adelante, evaluar ajuste fino (LoRA/QLoRA). El feedback **no** modifica el modelo automáticamente.

## Fases del proyecto

| # | Fase | Resultado comprobado |
|---|---|---|
| 1 | Inventariar la laptop | RAM, CPU, GPU, VRAM y almacenamiento conocidos. |
| 2 | Preparar Ubuntu | Sistema actualizado, SSH y red estable. |
| 3 | Preparar energía y refrigeración | Sin suspensiones inesperadas y temperaturas adecuadas. |
| 4 | Instalar Ollama | Servicio activo al iniciar Ubuntu. |
| 5 | Elegir y probar un modelo | Consumo y velocidad medidos. |
| 6 | Probar la API local | `/api/tags` y `/api/chat` responden en localhost. |
| 7 | Diseñar el backend | Rutas, validaciones, almacenamiento y autenticación definidos. |
| 8 | Programar el chat propio | Interfaz conectada a FastAPI con respuesta progresiva. |
| 9 | Añadir feedback | Pulgares, comentarios y registros ligados a mensajes. |
| 10 | Proteger la API propia | Clave generada en el servidor y autenticación en FastAPI. |
| 11 | Guardar conversaciones y valoraciones | Historial y feedback persistentes con SQLite. |
| 12 | Publicar en la red local | Acceso desde la Raspberry Pi a FastAPI con reglas UFW. |
| 13 | Publicar la interfaz en la Raspberry Pi | Contenedor Nginx para los archivos estáticos. |
| 14 | Configurar DuckDNS y Nginx Proxy Manager | Subdominios HTTPS separados para web y API. |
| 15 | Probar desde datos móviles | Acceso externo confirmado; diagnosticar CGNAT si falla. |
| 16 | Configurar WireGuard (opcional) | Acceso privado para administración o alternativa no pública. |
| 17 | Evaluar y mantener | Revisar feedback, probar mejoras, copias y actualizaciones. |

## Seguridad

Principios que el plan exige mantener:

- Ollama permanece en `127.0.0.1:11434`; nunca se publica el puerto 11434.
- FastAPI escucha en la LAN y UFW permite su puerto **solo** desde la Raspberry Pi o el origen real del proxy.
- Todo el tráfico público pasa por Nginx Proxy Manager con HTTPS y Let's Encrypt.
- El router solo reenvía TCP 80 y 443 hacia la Raspberry Pi; nunca 8000, 8084, 11434 ni el panel 81 de NPM.
- La API se protege con API Key (`Authorization: Bearer ...`) y comparación segura; el navegador usa sesiones, nunca una clave maestra en JavaScript.
- CORS limitado al origen exacto de la interfaz; cookies con `Secure`, `HttpOnly` y `SameSite`.
- Sin secretos, contraseñas ni claves en el repositorio, capturas o frontend. Los secretos van en `.env` (fuera de Git).
- Copias de seguridad de la base de datos, configuración y código.

## Estructura del repositorio

```text
.
├── LEEME.md
├── README.md
├── entradas/
├── referencias/
│   ├── Plan_de_implementacion_de_un_servidor_de_IA_local.md
│   └── media/
│       ├── image1.png
│       └── image2.png
└── salidas/
    └── Datos_y_notas_del_proyecto.md
```

Cuando comience la implementación se añadirán `backend/`, `frontend/`, `data/` y `docs/`, según la estructura propuesta en la sección 6.2 del plan.

## Cómo usar este plan

El plan está pensado para ejecutarse **fase por fase** con la ayuda de un agente de IA:

1. Antes de cada fase, revisar los resultados y criterios de aceptación de la anterior.
2. Inspeccionar hardware, versiones, IPs, puertos y servicios existentes antes de recomendar comandos.
3. No modificar servicios existentes (NPM, Docker, DuckDNS, router) sin identificar la configuración actual y proponer copia de seguridad o reversión.
4. Pedir confirmación antes de cada cambio y explicar qué hace cada comando.
5. Registrar al final de cada fase qué se hizo, qué falta y qué pruebas pasaron.

## Datos pendientes

Antes de elegir modelo y cerrar la configuración hay que completar (sección 15 del plan):

- Versión de Ubuntu, procesador, RAM, GPU/VRAM y espacio libre.
- IP LAN de la laptop y de la Raspberry Pi; puerto del contenedor Nginx.
- Subdominios DuckDNS reservados para la interfaz y la API.
- Acceso externo y posible CGNAT del proveedor.

## Referencias

- [Ollama para Linux: instalación](https://ollama.com/download/linux)
- [Ollama: introducción a la API](https://docs.ollama.com/api/introduction)
- [Ollama: API de chat](https://docs.ollama.com/api/chat)
- [Ollama: compatibilidad de hardware y GPU](https://docs.ollama.com/gpu)
- [FastAPI: seguridad](https://fastapi.tiangolo.com/tutorial/security/)
- [FastAPI: detrás de un proxy](https://fastapi.tiangolo.com/advanced/behind-a-proxy/)
- [Nginx Proxy Manager: guía](https://nginxproxymanager.com/guide/)
- [Ubuntu Server: cortafuegos UFW](https://ubuntu.com/server/docs/security-firewall/)
- [Ubuntu Server: OpenSSH](https://ubuntu.com/server/docs/service-openssh/)

---

> Este repositorio contiene únicamente documentación e imágenes. No incluye claves API, contraseñas ni datos personales.
