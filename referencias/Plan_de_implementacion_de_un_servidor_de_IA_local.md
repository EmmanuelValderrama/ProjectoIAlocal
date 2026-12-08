**PLAN DE PROYECTO / IMPLEMENTACIÓN TÉCNICA**

**Plan de implementación  
de un servidor de IA local**

Ubuntu · Ollama · FastAPI · Interfaz propia · Raspberry Pi · Nginx Proxy Manager

**Objetivo**

Construir un servidor de IA local en una laptop con Ubuntu, ejecutar modelos mediante Ollama, conectarlos a una interfaz web propia y acceder desde casa o desde Internet mediante una Raspberry Pi con Nginx Proxy Manager.

**Arquitectura prevista**

La laptop ejecuta Ollama y FastAPI. Una Raspberry Pi existente con Nginx Proxy Manager publica la interfaz y la API mediante subdominios HTTPS de DuckDNS. El documento organiza el trabajo por fases y contiene instrucciones para que un agente de IA ayude a ejecutar el plan sin modificar servicios existentes a ciegas.

**DOCUMENTO DE PLANIFICACIÓN PARA EJECUCIÓN CON UN AGENTE DE IA**

*Este plan define objetivos, arquitectura, tareas, verificaciones y criterios de aceptación. El agente debe avanzar por fases; la interfaz web propia se programará cuando el usuario lo solicite.*

5 de diciembre de 2026

## 0. Cómo utilizar este plan con un agente de IA

Este documento es la hoja de ruta del proyecto. Debe entregarse al agente de IA que vaya a ayudar con la configuración de Ubuntu, el desarrollo del backend y la integración con la Raspberry Pi. El agente debe tratarlo como un plan de trabajo, no como autorización para ejecutar todos los comandos de forma automática.

### Instrucciones para el agente

- Actúa como administrador de sistemas Linux y arquitecto de software. Explica qué hará cada cambio y por qué, con instrucciones adecuadas para Ubuntu.

- Avanza por fases en el orden indicado. Antes de empezar una fase, revisa los resultados de la fase anterior y confirma que se cumplen sus criterios de aceptación.

- Inspecciona el hardware, las versiones, las direcciones IP, los puertos y los servicios existentes antes de recomendar comandos concretos. No inventes valores para sustituir los marcadores como IP_DE_LA_LAPTOP o NOMBRE_DEL_MODELO.

- Pregunta por un dato que falte cuando sea necesario para evitar una configuración incorrecta

- Antes de modificar servicios existentes en la Raspberry Pi, Nginx Proxy Manager, Docker, DuckDNS o el router, identifica la configuración actual y propone una copia de seguridad o un procedimiento de reversión.

- No elimines contenedores, volúmenes, redes Docker, certificados, reglas de firewall ni archivos de configuración existentes sin explicar el impacto y obtener autorización explícita.

- No publiques el puerto 11434 de Ollama ni permitas acceso público directo al motor de modelos. Las peticiones deben pasar por FastAPI.

- No incluyas API Keys, contraseñas ni secretos en JavaScript del navegador, repositorios Git, capturas de pantalla o ejemplos compartidos. Los secretos se guardan en el servidor.

- La interfaz web será propia. No sustituyas este requisito por Open WebUI. El usuario quiere programar su interfaz; el agente debe ayudar a diseñar y conectarla según las instrucciones del usuario, no crearla de manera anticipada.

- Los votos y comentarios de feedback deben guardarse vinculados a cada respuesta. No cambies automáticamente los pesos del modelo a partir de votos: cualquier mejora debe pasar por revisión, evaluación y posibilidad de volver a una versión anterior.

- Para cada fase, presenta los comandos por bloques pequeños paso por paso , explica qué resultado se espera y pide o analiza la salida antes de continuar cuando pueda existir riesgo de afectar el sistema.

- Al finalizar una fase, registra qué se hizo, qué falta, qué pruebas pasaron y cualquier cambio realizado respecto de este plan.

- En cada sub plan como por ejemplo “2.1” pregunta antes de hacer cada cosa y tambien explicala facilmente

### Resultado final esperado

El proyecto se considerará completado cuando la laptop ejecute Ollama y FastAPI de forma estable; la interfaz web propia pueda conversar con el modelo; cada respuesta admita pulgar arriba o abajo y un comentario explicativo; el backend almacene el feedback y el modelo de inteligencia artificial se entre “por sí solo” con esto me refiero a que con el feedback sepa que hizo bien y que no debería volver a hacer por lo tanto el modelo iria mejorando con el paso del tiempo como un tipo de machine learning; una API Key permita el acceso autenticado desde otras computadoras; y la Raspberry Pi publique la interfaz y la API mediante dos Proxy Hosts HTTPS en Nginx Proxy Manager, sin exponer Ollama ni los puertos administrativos. También deben existir pruebas desde fuera de casa, copias de seguridad y documentación de operación. Todo esto debe ser a prueba de hackers o gente mal intencionada

## 1. Qué vamos a construir

La laptop será el equipo servidor. En ella se ejecutará el modelo de IA y también el backend que recibirá las peticiones de la interfaz web.

La interfaz del navegador será un proyecto propio: lo que harás (todavía no) programar su aspecto, conversaciones, selector de modelos, historial y demás funciones. No se instalará Open WebUI como interfaz principal.

### Arquitectura propuesta

![Arquitectura general del servidor de IA](media/image1.png)

**Responsabilidad de cada componente**

| **Componente** | **Función** |
|----|----|
| Ubuntu | Sistema operativo del servidor. |
| Ollama | Descarga, administra y ejecuta los modelos locales. |
| Modelo local | Genera las respuestas. Su tamaño debe ajustarse a la RAM y a la VRAM disponibles. |
| Backend con FastAPI | Recibe las peticiones del navegador, valida los datos y se comunica con Ollama. |
| Interfaz web propia | Pantalla de chat y demás controles que programarás. |
| SQLite | Guarda conversaciones, valoraciones, comentarios y otros datos de la aplicación. |
| Autenticación de la API | Protege el backend con una clave propia o, si habrá varios usuarios, con cuentas y sesiones. |
| Raspberry Pi + Nginx Proxy Manager | Punto de entrada HTTPS para publicar la interfaz y el backend mediante subdominios. |
| Nginx en contenedor (Raspberry Pi) | Sirve los archivos estáticos de la interfaz web propia. |
| DuckDNS | Hace que los nombres de dominio apunten a la IP pública de la casa. |
|  |  |

### Por qué usaremos un backend intermedio

No conviene que el navegador se conecte directamente a Ollama. El backend permitirá validar peticiones, controlar qué modelos se pueden usar, guardar conversaciones y aplicar autenticación. Además, Ollama permanecerá escuchando únicamente en la propia laptop.

**Flujo de una conversación:**

1.  El usuario escribe un mensaje en la interfaz.

2.  La interfaz envía la conversación al backend.

3.  FastAPI valida el modelo y el contenido recibido.

4.  FastAPI envía la conversación a la API local de Ollama.

5.  Ollama genera la respuesta.

6.  FastAPI transmite fragmentos de texto al navegador.

7.  La interfaz muestra la respuesta progresivamente, sin esperar a que termine toda la generación.

8.  Al terminar, la interfaz muestra los botones de pulgar arriba y pulgar abajo. Si el usuario vota, el frontend envía el identificador del mensaje y la valoración al backend.

## Recuerda instalar ubuntu con interfaz grafica

## 2. Antes de instalar: conocer el hardware

La capacidad de ejecutar modelos depende principalmente de la memoria disponible, el procesador, la GPU y la refrigeración. No hay que elegir un modelo por su popularidad: primero hay que conocer el equipo.

### 2.1. Comprobar el sistema

Ejecuta estos comandos en Ubuntu:

```bash
lsb_release -a
uname -a
hostnamectl
```

### 2.2. Comprobar procesador y memoria RAM

```bash
lscpu
free -h
```

### 2.3. Comprobar almacenamiento

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
df -h
```

Conviene reservar espacio para Ubuntu, los modelos, los archivos de la aplicación, los registros y las copias de seguridad. Los modelos pueden ocupar varios GB cada uno.

### 2.4. Comprobar la GPU

Para NVIDIA:

```bash
lspci | grep -i nvidia
nvidia-smi
```

nvidia-smi permite comprobar si el controlador reconoce la GPU y muestra, entre otros datos, la memoria de vídeo. Si el comando no existe o no reconoce la tarjeta, primero hay que revisar la instalación del controlador.

Para otras GPU, consulta la documentación de compatibilidad de Ollama antes de elegir el método de aceleración.

### 2.5. Registrar los datos del equipo

Completa esta tabla antes de seleccionar un modelo:

| **Dato**               | **Valor del equipo**  |
|------------------------|-----------------------|
| Versión de Ubuntu      | Pendiente             |
| Procesador             | Pendiente             |
| RAM total              | Pendiente             |
| GPU                    | Pendiente             |
| VRAM                   | Pendiente / no aplica |
| Espacio libre en disco | Pendiente             |
| Conexión de red        | Wi-Fi / Ethernet      |

**Regla importante:** la memoria necesaria no depende únicamente del tamaño del archivo del modelo. También influyen la cuantización, la longitud del contexto, la caché y el número de solicitudes simultáneas. Hay que probar el modelo en el equipo real.

## 3. Preparar Ubuntu como servidor

### 3.1. Actualizar el sistema

```bash
sudo apt update
sudo apt full-upgrade -y
sudo reboot
```

### 3.2. Instalar herramientas básicas

```bash
sudo apt install -y curl git python3 python3-venv python3-pip openssh-server ufw
```

- curl: descargar recursos y probar la API.

- git: administrar el proyecto de la aplicación.

- python3, venv y pip: preparar el backend con FastAPI.

- openssh-server: administrar el servidor desde otro equipo.

- ufw: configurar el cortafuegos de Ubuntu.

### 3.3. Activar SSH

```bash
sudo systemctl enable --now ssh
sudo systemctl status ssh
```

Desde otro equipo de la misma red podrás conectarte con:

```bash
ssh USUARIO@IP_DE_LA_LAPTOP
```

Usa una contraseña robusta. Más adelante conviene configurar claves SSH y restringir el acceso administrativo.

### 3.4. Darle una dirección estable en la red

En el router, crea una **reserva DHCP** para que la laptop reciba siempre la misma dirección IP. Es preferible reservarla en el router antes que configurar una IP manual sin conocer la red.

También se recomienda Ethernet cuando sea posible: suele ofrecer una conexión más estable que Wi-Fi.

**Pasos para configurar la reserva DHCP:**

1.  **Obtén la dirección MAC y la IP actual de tu laptop en Ubuntu:**

> Abre la terminal y ejecuta:
>
> ip -br link && ip -br addr
>
> Anota la dirección MAC (formato xx:xx:xx:xx:xx:xx) y la dirección IP de la interfaz que estás usando (eth0/enp... si es por cable, o wlan0/wlp... si es Wi-Fi).
>
> *Verificación: Confirmas que la interfaz aparece en estado UP y tienes anotados su código MAC y su IP actual (ej. 192.168.1.50).*

2.  **Entra al panel de administración de tu router:**

> Averigua la dirección de tu router ejecutando:
>
> ip route | grep default
>
> Abre esa IP (por ejemplo, http://192.168.1.1) en un navegador e inicia sesión con las credenciales de administrador del router (suelen estar en una etiqueta debajo del aparato si no las has cambiado).
>
> *Verificación: Accedes al menú principal de configuración de red del router.*

3.  **Asigna la reserva DHCP:**

> Busca la sección Red local (LAN), Servidor DHCP o Reserva de direcciones (DHCP Reservation / Static Lease). Añade una nueva regla vinculando la dirección MAC de la laptop con la dirección IP que deseas dejarle fija y guarda los cambios.
>
> *Verificación: El dispositivo aparece guardado en la lista de asignaciones estáticas o reservas DHCP del router.*

4.  **Comprueba que la reserva funciona:**

> Reinicia la conexión de red en Ubuntu (desconecta y vuelve a conectar el cable o el Wi-Fi, o ejecuta sudo systemctl restart NetworkManager) y vuelve a revisar con ip -br addr.
>
> *Verificación: Ubuntu obtiene exactamente la misma dirección IP que reservaste en el router.*

### 3.5. Evitar que la laptop se suspenda

Un servidor no puede atender peticiones mientras está suspendido. Hay que configurar el comportamiento de energía de Ubuntu para que no entre en suspensión durante el funcionamiento como servidor.

- Configura la suspensión automática para que no interrumpa el servicio cuando la laptop esté conectada a la corriente.

- Si necesitas cerrar la tapa, configura la acción de cierre para que no suspenda el equipo.

- Prueba primero con la laptop abierta y supervisa las temperaturas antes de dejarla funcionando con la tapa cerrada.

- Colócala sobre una superficie firme y ventilada. No la dejes encendida dentro de una mochila ni en un espacio cerrado.

La opción de ignorar el cierre de tapa puede configurarse mediante GNOME o systemd-logind; el método exacto depende de la versión y del entorno de escritorio. No cambies esta opción sin comprobar antes la refrigeración.

## 4. Instalar el motor de IA: Ollama

Ollama será el servicio que ejecute los modelos. La instalación oficial para Linux utiliza el instalador publicado por Ollama.

### 4.1. Instalar

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Ejecuta el comando únicamente desde la página oficial de Ollama y revisa sus instrucciones si el instalador cambia.

### 4.2. Verificar el servicio

```bash
ollama --version
sudo systemctl status ollama
```

Si necesitas revisar los registros:

```bash
sudo journalctl -u ollama -f
```

En una instalación estándar de Linux, Ollama se configura como servicio de systemd.

### 4.3. Elegir y descargar un modelo

No se fija un modelo en esta guía porque todavía falta conocer la RAM y la VRAM de la laptop.

El procedimiento será:

1.  Revisar el catálogo de modelos y sus requisitos.

2.  Elegir una variante que pueda ejecutarse con la memoria disponible.

3.  Preferir una variante cuantizada razonable para las pruebas iniciales.

4.  Descargar un solo modelo y medir su velocidad y consumo.

5.  Probar otro modelo únicamente después de registrar el resultado del primero.

Cuando hayas elegido el modelo, los comandos tendrán esta forma:

```bash
ollama pull NOMBRE_DEL_MODELO
ollama run NOMBRE_DEL_MODELO
```

Sustituye NOMBRE_DEL_MODELO por el nombre exacto de la biblioteca de Ollama. No copies literalmente el marcador.

### 4.4. Comprobar qué modelos están instalados

```bash
ollama list
```

### 4.5. Comprobar el uso de GPU y CPU

Con un modelo cargado, ejecuta:

```bash
ollama ps
```

La columna de procesador permite comprobar si el modelo está en GPU, CPU o repartido entre ambas. También puedes observar la memoria de la GPU con:

```bash
watch -n 1 nvidia-smi
```

Si el equipo dispone de una GPU NVIDIA compatible, Ollama puede utilizarla. La compatibilidad depende de la generación de la tarjeta y de la versión del controlador; compruébala en la documentación vigente antes de modificar los controladores o instalar componentes CUDA manualmente.

## 5. Probar la API local de Ollama

Ollama ofrece una API HTTP local. En una instalación normal escucha en 127.0.0.1:11434.

> **Nota:** Los comandos de los puntos 5.1 y 5.2 se ejecutan en la terminal de Ubuntu Server, es decir, en el equipo donde estás instalando Nextcloud e Immich.

### 5.1. Comprobar que responde

```bash
curl http://127.0.0.1:11434/api/tags
```

La respuesta incluye los modelos disponibles. Este endpoint será útil para que el backend propio pueda construir el selector de modelos.

### 5.2. Probar una conversación

```bash
curl http://127.0.0.1:11434/api/chat \
-H "Content-Type: application/json" \
-d '{
"model": "NOMBRE_DEL_MODELO",
"messages": [
{"role": "user", "content": "Hola. Responde en español."}
],
"stream": false
}'
```

Cambia NOMBRE_DEL_MODELO por uno que ya esté instalado. La respuesta se encuentra en el contenido del mensaje del asistente.

### 5.3. Entender la estructura de los mensajes

La API de chat utiliza una lista de mensajes. Los roles habituales son:

| **Rol** | **Uso** |
|----|----|
| system | Instrucciones generales del comportamiento del modelo, cuando el modelo las admite. |
| user | Mensaje escrito por el usuario. |
| assistant | Todas las respuestas anteriores del modelo |
| tool | Resultado de una herramienta, cuando se implementen llamadas a herramientas. |

Para mantener una conversación, el backend enviará el historial necesario en cada petición. La aplicación lo guardara en una base de datos para que el modelo pueda ser entrenado en este punto le debes preguntar al usuario : que quiere hacer con las respuestas que no tienen feedback.

## 6. Diseñar la aplicación web que programarás

Esta sección define cómo construir la interfaz propia. **No crea el frontend ni el backend:** establece su estructura y el contrato entre ambas partes para que puedas implementarlos después.

### 6.1. Tecnologías recomendadas

| **Capa** | **Tecnología recomendada** | **Motivo** |
|----|----|----|
| Interfaz | HTML, CSS y JavaScript o TypeScript | Permite construir una interfaz completamente personalizada. |
| Framework visual | React, Vue o JavaScript sin framework | Elección de desarrollo; no es obligatorio usar un framework. |
| Backend | Python + FastAPI | Sirve la aplicación y se comunica con Ollama. |
| Motor de IA | Ollama | Ejecuta los modelos localmente y ofrece una API HTTP. |
| Base de datos | SQLite | Guarda conversaciones y configuración sin necesitar un servidor de base de datos separado. |

**Recomendación inicial:** FastAPI para el backend y una interfaz en HTML, CSS y JavaScript/TypeScript

### 6.2. Estructura de carpetas propuesta

```text
servidor-ia/
├── backend/
│ ├── app/
│ │ ├── main.py
│ │ ├── routes/
│ │ │ ├── health.py
│ │ │ ├── models.py
│ │ │ ├── chat.py
│ │ │ ├── feedback.py
│ │ │ └── auth.py
│ │ ├── services/
│ │ │ └── ollama_client.py
│ │ ├── schemas/
│ │ ├── security/
│ │ └── database/
│ ├── requirements.txt
│ └── .env.example
├── frontend/
│ ├── index.html
│ ├── assets/
│ ├── css/
│ └── js/
├── data/
│ └── conversations.db
├── docs/
└── README.md
```

### 6.3. Qué debe hacer el backend

El backend actuará como intermediario y tendrá, como mínimo, estas rutas:

| **Ruta** | **Método** | **Responsabilidad** |
|----|----|----|
| /api/health | GET | Indicar si el backend y Ollama responden. |
| /api/models | GET | Consultar los modelos instalados y devolver una lista segura para la interfaz. |
| /api/chat | POST | Recibir el historial y solicitar una respuesta al modelo elegido. Debe devolver un identificador único para el mensaje generado. |
| /api/feedback | POST | Guardar el pulgar arriba/abajo, el mensaje valorado y un comentario opcional. |
| /api/conversations | GET/POST | Listar y guardar conversaciones. |
| /api/conversations/{id} | GET/DELETE | Más adelante, consultar o eliminar una conversación. |

El backend debe validar que el modelo solicitado existe, limitar el tamaño de las peticiones y devolver errores comprensibles. No debe aceptar rutas, comandos del sistema o parámetros arbitrarios enviados por el navegador si en este momento tienes alguna duda preguntala.

### 6.4. Cómo conectar FastAPI con Ollama

El backend enviará las solicitudes al servicio local, usando como dirección base:

```text
http://127.0.0.1:11434
```

Para listar modelos utilizará GET /api/tags. Para conversar utilizará POST /api/chat con un cuerpo que contenga el nombre del modelo, la lista de mensajes y la opción de transmisión en directo.

Ollama puede transmitir la respuesta por fragmentos. El backend debe leer esos fragmentos y reenviarlos al navegador. De este modo, el texto aparecerá a medida que el modelo lo genere.

**Decisión de implementación:** utiliza fetch() en el navegador y lectura progresiva del cuerpo de la respuesta (ReadableStream). El backend puede reenviar NDJSON o convertirlo a SSE, pero debe definirse un único formato y mantenerlo consistente. Para una petición POST con historial, fetch() con lectura de flujo es una opción flexible.

### 6.5. Qué debe hacer la interfaz

Construye la interfaz por etapas, no todas las funciones a la vez.

**Primera versión (MVP):**

- Mostrar el estado de conexión con el servidor.

- Consultar y mostrar los modelos instalados.

- Permitir seleccionar un modelo.

- Mostrar los mensajes del usuario y del asistente.

- Enviar mensajes al backend.

- Mostrar la respuesta progresivamente mientras se genera.

- Permitir detener una generación en curso.

- Mostrar errores de conexión o de generación.

**Segunda versión:**

- Crear una conversación nueva.

- Mantener el historial durante la sesión.

- Guardar y recuperar conversaciones con SQLite.

- Añadir debajo de cada respuesta los botones de pulgar arriba y pulgar abajo.

- Enviar las valoraciones a /api/feedback y guardar el resultado asociado al mensaje correcto.

- Después de elegir cualquiera de los dos pulgares, mostrar un campo de texto opcional para explicar la valoración: **¿Qué estuvo bien?** para el pulgar arriba y **¿Qué estuvo mal?** para el pulgar abajo. Permitir enviar el voto con o sin comentario.

- Cambiar el nombre y eliminar conversaciones.

- Permitir borrar el historial de una conversación.

**Etapa posterior:**

- Ajustes de temperatura, contexto y otros parámetros compatibles.

- Perfiles o instrucciones de sistema.

- Carga y análisis de documentos, si se diseña un sistema RAG.

- Búsqueda semántica en documentos.

- Herramientas y funciones externas, con permisos explícitos.

- Panel de revisión de feedback para detectar respuestas problemáticas.

- Gestión de usuarios, sesiones y claves independientes si habrá más de una persona o aplicación usando el servidor.

- Evaluaciones periódicas para comprobar si los cambios realmente mejoran las respuestas.

- **Generación y previsualización de artefactos (Artifacts):** Panel lateral o ventana dedicada donde la IA pueda crear, renderizar y permitir editar o descargar código, páginas web (HTML/CSS/JS), diagramas, documentos Markdown o componentes interactivos de forma separada al flujo normal del chat.

### 6.6. Reglas importantes para el diseño

- No guardes secretos, contraseñas ni claves privadas en el JavaScript del navegador.

- No coloques la dirección directa de Ollama como API pública de la interfaz.

- No confíes en que los datos enviados desde el navegador sean válidos.

- Usa un indicador visible cuando el modelo esté generando.

- Evita enviar el historial completo sin límite: define una estrategia para conversaciones largas.

- Diferencia los errores del backend, la conexión y el motor de IA.

- Diseña la interfaz web para escritorio y móvil.

- Ejecuta los artefactos web (HTML/JavaScript) dentro de un entorno aislado (iframe con atributo sandbox estricto) para evitar que código generado por el modelo acceda a cookies, sesiones o al almacenamiento de la interfaz principal.

### 6.7. Feedback: pulgar arriba y pulgar abajo

La interfaz debe permitir valorar cada respuesta del asistente. Coloca dos controles debajo de cada mensaje generado:

- **Pulgar arriba:** la respuesta fue útil o satisfactoria.

- **Pulgar abajo:** la respuesta tuvo algún problema.

Al pulsar uno de ellos, la interfaz debe mostrar un pequeño espacio de texto para que el usuario explique su decisión. Si elige el pulgar arriba, el campo puede mostrar el texto **¿Qué estuvo bien de esta respuesta?**; si elige el pulgar abajo, debe mostrar **¿Qué estuvo mal o qué debería mejorar?**. El comentario será opcional: se podrá enviar solamente el voto o acompañarlo de una explicación. Incluye un botón para guardar la valoración y, si se desea, otro para omitir el comentario.

No basta con guardar un contador general: cada valoración debe quedar vinculada al mensaje concreto que la originó. El usuario podrá cambiar su voto; en ese caso se actualiza la valoración existente en lugar de crear votos duplicados. Si cambia el pulgar, permite también editar el comentario para que corresponda a la nueva valoración.

**Datos recomendados para guardar**

| **Campo** | **Para qué sirve** |
|----|----|
| feedback_id | Identificador del registro de feedback. |
| message_id | Identifica exactamente la respuesta valorada. |
| user_id o session_id | Identifica quién valoró la respuesta; permite limitar a un voto por usuario y mensaje. |
| conversation_id | Permite consultar el contexto de la conversación. |
| model_name | Identifica el modelo usado. |
| rating | Valor 1 para positivo o -1 para negativo. |
| reason | Categoría opcional: para votos positivos, por ejemplo, correcta, clara, completa o útil; para votos negativos, incorrecta, incompleta, confusa, desactualizada, tono inadecuado u otra. |
| comment | Explicación opcional escrita por el usuario, tanto para votos positivos como negativos. |
| created_at | Fecha y hora de la valoración. |

La tabla de mensajes debe conservar, según la política de privacidad de la aplicación, el texto de la respuesta y el contexto mínimo necesario para poder revisar el voto. No guardes contraseñas, claves API ni datos personales innecesarios dentro del feedback. Informa al usuario de qué datos se guardan y permite eliminar conversaciones y sus valoraciones relacionadas.

**¿Cómo hará que la IA mejore?**

Un pulgar arriba o abajo No **modifica por sí solo los parámetros internos del modelo**. El modelo local seguirá siendo el mismo hasta que tú cambies sus instrucciones, su información auxiliar o sus pesos. El feedback es una fuente de datos para un proceso de mejora controlado.

Se recomienda avanzar por niveles:

1.  **Recopilar y medir:** contar votos positivos y negativos por modelo, versión de instrucciones y tipo de pregunta. Revisar los comentarios negativos para identificar patrones.

2.  **Mejorar las instrucciones:** cuando se detecte un problema repetido, ajustar el prompt de sistema o la lógica del backend y comparar resultados antes y después.

3.  **Añadir conocimiento revisado (RAG):** cuando los errores se deban a falta de información propia, incorporar documentos verificados a una base de conocimiento que el sistema consulte al responder. Los comentarios positivos también pueden ayudar a identificar explicaciones útiles o fuentes valiosas, pero ni un voto positivo ni uno negativo deben convertirse automáticamente en conocimiento: primero hay que revisar la información.

4.  **Crear un conjunto de evaluación:** guardar ejemplos revisados por una persona, con la pregunta, la respuesta, el motivo del voto y una respuesta o criterio considerado correcto. Usarlo para probar nuevas instrucciones y modelos.

5.  **Ajustar el modelo más adelante:** si se reúnen suficientes ejemplos de calidad, estudiar un ajuste supervisado o un método de preferencias como DPO, posiblemente con LoRA/QLoRA según el hardware. Esta etapa exige limpiar y revisar los datos, preparar pares de respuestas y evaluar el resultado. No se debe entrenar directamente con todos los votos sin revisión.

**Regla de seguridad y calidad:** no implementes aprendizaje autónomo inmediato que modifique el modelo después de cada voto. Los votos pueden ser accidentales, contradictorios o malintencionados. Primero deben guardarse, analizarse y, cuando se vayan a usar para entrenamiento, revisarse. Mantén una versión anterior del modelo y un conjunto fijo de preguntas para poder detectar regresiones.

**Rutas que deberá implementar el backend**

| **Ruta** | **Método** | **Responsabilidad** |
|----|----|----|
| /api/feedback | POST | Crear o actualizar la valoración de un mensaje. |
| /api/feedback/{message_id} | GET | Consultar la valoración del mensaje, si el usuario tiene permiso. |
| /api/admin/feedback | GET | Panel privado para revisar valoraciones y comentarios. |
| /api/admin/feedback/export | GET | Exportar ejemplos seleccionados para evaluación; requiere permiso administrativo. |

El panel administrativo no debe estar abierto a cualquier usuario de la red. Las funciones de exportación y revisión deben requerir autenticación y respetar las reglas de privacidad.

### 6.8. Acceso a Internet mediante llamadas a herramientas (Function Calling / Tool Use)

Los modelos ejecutados en Ollama están aislados por diseño y no tienen conexión directa a Internet; para darles acceso a información actualizada, el backend en FastAPI debe actuar como puente ejecutando búsquedas web e inyectando los resultados en el contexto del modelo antes de generar la respuesta.

**Advertencia de seguridad:** Nunca le des salida directa a Internet al proceso de Ollama ni le permitas ejecutar comandos arbitrarios del sistema basados en la respuesta del modelo (riesgo de inyección de prompts). Todo acceso externo debe pasar por funciones estrictamente controladas y filtradas en el código de FastAPI.

**Pasos para implementarlo:**

1.  **Elegir un modelo compatible con herramientas:**

> En Ollama, asegúrate de usar un modelo que soporte tools nativamente (por ejemplo, qwen2.5, llama3.1, llama3.2 o mistral-nemo).
>
> *Verificación: Al revisar la ficha del modelo en la biblioteca de Ollama, aparece la etiqueta tools.*

2.  **Conectar un motor de búsqueda gratuito o privado en FastAPI:**

    - **SearXNG (autoalojado):** Puedes levantarlo como otro contenedor Docker en la Raspberry Pi o laptop. Te da resultados de Google, Bing y DuckDuckGo en formato JSON sin límites de cuota ni claves API.

    - **DuckDuckGo Search (duckduckgo-search):** Una librería ligera de Python (pip install duckduckgo-search) que permite hacer consultas web rápidas sin registrar tarjetas ni cuentas.

3.  **Implementar el ciclo de herramientas en la ruta /api/chat:**

    - Envía la pregunta del usuario a Ollama junto con el parámetro tools describiendo una función (por ejemplo, buscar_en_internet(consulta: str)).

    - Si el modelo detecta que necesita datos recientes, no responderá texto, sino un objeto tool_calls con la consulta de búsqueda.

    - El backend en FastAPI intercepta esa llamada, ejecuta la búsqueda en Python, toma los 3 o 5 mejores fragmentos de texto (snippets) y los devuelve a Ollama como un mensaje con rol "tool".

    - Ollama lee esos resultados y redacta la respuesta final para la interfaz web.

> *Verificación: Al preguntar "¿Cuál es el precio del dólar hoy en Colombia?", los registros de FastAPI muestran la ejecución de buscar_en_internet y el modelo responde con datos actuales.*

## 7. Publicar el sitio en la red local

En esta arquitectura, la interfaz web se servirá desde un contenedor Nginx en la Raspberry Pi, mientras que FastAPI y Ollama se ejecutarán en la laptop.

Durante las pruebas dentro de casa, la Raspberry Pi comprobará el backend usando una dirección similar a:

```text
http://IP_DE_LA_LAPTOP:8000
```

El puerto 8000 es una propuesta para FastAPI; se puede cambiar. Para aceptar conexiones desde la Raspberry Pi, FastAPI tendrá que escuchar en la interfaz de red (por ejemplo, 0.0.0.0:8000) y UFW permitirá el acceso únicamente desde la Raspberry Pi. Esto aplica al backend, **no a Ollama**: Ollama debe permanecer en 127.0.0.1:11434.

La interfaz estática se abrirá desde la IP de la Raspberry Pi y su puerto local (por ejemplo, http://IP_DE_LA_RASPBERRY:8084). En producción, NPM dará HTTPS a los dominios públicos.

### 7.1. Mantener Ollama privado

La arquitectura recomendada mantiene Ollama en 127.0.0.1:11434, accesible desde el backend de la misma laptop. No hace falta exponer el puerto 11434 a la red local.

Si el backend y Ollama están en la misma máquina, no cambies OLLAMA_HOST a 0.0.0.0.

### 7.2. Configurar UFW

Antes de activar el cortafuegos, comprueba que SSH está permitido para no perder el acceso remoto:

```bash
sudo ufw allow OpenSSH
```

Permite el puerto del backend únicamente desde la IP LAN de la Raspberry Pi que ejecuta Nginx Proxy Manager. Ejemplo ilustrativo:

```bash
sudo ufw allow from 192.168.1.20 to any port 8000 proto tcp
sudo ufw enable
sudo ufw status verbose
```

En este ejemplo, 192.168.1.20 es la IP de la Raspberry Pi. Sustitúyela por la dirección real. Si Docker/Nginx Proxy Manager llega a FastAPI desde otra IP de origen (por ejemplo, por la configuración de red de Docker), identifica esa IP en los registros y permite solo ese origen. No abras el puerto 8000 a toda Internet ni el puerto 11434 de Ollama.

### 7.3. Prueba dentro de la red local

1.  Desde la Raspberry Pi, prueba el backend con curl http://IP_DE_LA_LAPTOP:8000/health (la ruta /health deberá existir en FastAPI).

2.  Desde un teléfono o PC conectado a la misma red, abre http://IP_DE_LA_RASPBERRY:8084 para comprobar el contenedor Nginx que sirve la interfaz.

3.  Verifica que la interfaz puede comunicarse con FastAPI a través de la dirección que hayas configurado para pruebas.

4.  Cuando NPM y los dominios HTTPS estén configurados, prueba el flujo completo desde el navegador.

El puerto 8000 no tiene por qué estar disponible directamente desde todos los dispositivos de la LAN: en esta arquitectura se limita al proxy de la Raspberry Pi. Si la prueba desde la Raspberry Pi falla, revisa IP, puerto, UFW y conectividad entre los dos equipos.

## 8. Crear una API Key para usar tu servidor desde otra computadora

Aquí hay que distinguir dos cosas:

- **API de Ollama local:** en una instalación local normal, http://127.0.0.1:11434 no solicita una API Key. Esa API está pensada para el acceso local.

- **API de tu aplicación (FastAPI):** esta sí tendrá autenticación. La clave la generarás tú en la laptop servidor y servirá para autorizar clientes que llamen al backend desde otra computadora. La clave no pertenece al modelo y no se obtiene desde los parámetros del modelo.

La idea es que otros equipos no se conecten directamente al puerto de Ollama. Se conectarán al backend FastAPI, que verificará la clave y luego enviará la petición a Ollama por localhost.

### 8.1. Generar una clave secreta en Ubuntu

Cuando implementes la autenticación del backend, crea una clave aleatoria desde la laptop servidor:

```bash
openssl rand -hex 32
```

Copia el resultado y guárdalo como secreto de la aplicación en un archivo backend/.env (este archivo lo leerá el backend; todavía no existe en la fase de planificación):

```text
APP_API_KEY=PEGA_AQUI_LA_CLAVE_GENERADA
OLLAMA_BASE_URL=http://127.0.0.1:11434
```

Protege el archivo y evita que Git lo publique:

```bash
chmod 600 backend/.env
```

Añade estas entradas a .gitignore:

```text
.env
.env.*
!.env.example
```

No pongas la clave real en .env.example; ese archivo solo debe contener nombres de variables y valores de ejemplo. No compartas la clave en capturas, chats o repositorios.

### 8.2. Cómo debe verificarla FastAPI

Cuando programes el backend, configura una dependencia de autenticación que lea la clave desde una variable de entorno y compare el valor recibido con ella. FastAPI dispone de herramientas como APIKeyHeader y HTTPBearer para leer credenciales desde encabezados HTTP. La comparación del secreto debe hacerse de forma segura, por ejemplo con secrets.compare_digest, y las rutas privadas deben rechazar solicitudes sin credenciales o con una clave incorrecta mediante un error 401 Unauthorized.

El formato recomendado para clientes será:

```text
Authorization: Bearer TU_API_KEY
```

No añadas la clave como parámetro de la URL: las URL pueden acabar en historiales, registros y capturas. Para una primera instalación personal puedes comenzar con una clave de aplicación. Si después habrá varios clientes, crea una tabla de claves independientes (guarda hashes de las claves, no el valor en texto claro), con nombre, permisos, fecha de creación, última utilización y posibilidad de revocación.

### 8.3. Conectarte desde otra computadora

Primero averigua la IP local de la laptop servidor:

```bash
ip -br addr
```

Durante las pruebas en casa, la dirección base del backend será parecida a esta (ejemplo):

```text
http://192.168.1.50:8000
```

Cuando Nginx Proxy Manager esté configurado, los clientes externos utilizarán el dominio HTTPS de la API, por ejemplo https://api.minube.duckdns.org. No utilizarán la IP privada ni el puerto 8000 desde Internet.

Una vez que hayas implementado y protegido /api/models, un cliente externo deberá usar el dominio HTTPS:

```bash
curl https://api.minube.duckdns.org/api/models \
-H "Authorization: Bearer TU_API_KEY"
```

Para enviar una pregunta, el cliente usará el endpoint de chat de tu backend, no el puerto 11434. El siguiente ejemplo es un contrato sugerido para tu propio /api/chat; tendrás que mantener el mismo formato cuando programes FastAPI:

```bash
curl -X POST https://api.minube.duckdns.org/api/chat \
-H "Authorization: Bearer TU_API_KEY" \
-H "Content-Type: application/json" \
-d '{"model":"NOMBRE_DEL_MODELO","messages":[{"role":"user","content":"Hola, ¿estás funcionando?"}]}'
```

Para una prueba interna hecha directamente desde la Raspberry Pi, puedes sustituir el dominio por http://IP_DE_LA_LAPTOP:8000; esa dirección privada no estará disponible desde Internet y el firewall debe limitarla al proxy.

Si activas respuestas en streaming, el cliente deberá leer la respuesta progresivamente. El nombre NOMBRE_DEL_MODELO debe coincidir con un modelo que esté instalado en Ollama.

En una aplicación externa de servidor a servidor, configura estos dos valores del lado seguro del cliente:

```text
BASE_URL=https://api.minube.duckdns.org
API_KEY=TU_API_KEY
```

api.minube.duckdns.org es un nombre de ejemplo: usa el subdominio que registres en DuckDNS y configures en Nginx Proxy Manager.

Si vas a integrar el servidor en un programa de escritorio o en el backend de otra aplicación, guarda la clave en una variable de entorno o almacén de secretos de ese programa.

**Conexión con OpenCode:**

Es posible conectar OpenCode a tu servidor usando la API Key del backend en FastAPI, siempre que la integración cumpla ciertos requisitos:

1.  **Autenticación segura:** Envía la clave en el encabezado Authorization: Bearer TU_API_KEY (guardada en una variable de entorno del equipo cliente, nunca escrita en texto plano en archivos compartidos ni en el frontend web).

2.  **Compatibilidad de rutas y streaming:** OpenCode espera endpoints estándar (por ejemplo, rutas compatibles con OpenAI o el esquema de Ollama) y respuestas en streaming. Si tu FastAPI solo expone rutas personalizadas como /api/chat, necesitarás añadir rutas o un adaptador compatible en el backend.

3.  **Uso de red:** Configura la baseURL apuntando a tu subdominio HTTPS de DuckDNS/Nginx Proxy Manager (por ejemplo, https://api.minube.duckdns.org) para conexiones externas, o a la dirección interna permitida por UFW/proxy en red local, sin exponer directamente el puerto 11434 de Ollama.

### 8.4. Advertencia sobre las aplicaciones web en el navegador

Una clave incluida en JavaScript, HTML, almacenamiento local del navegador o una petición visible desde las herramientas de desarrollo **no es secreta**. Cualquier usuario que pueda cargar esa página podría extraerla. Por tanto:

- Si el otro equipo abre tu interfaz web alojada en la laptop, el navegador debe comunicarse con tu backend mediante una sesión de usuario segura; no debes incrustar una clave maestra en el frontend.

- Si necesitas claves para programas externos, genera una clave diferente por aplicación o dispositivo, con permisos y posibilidad de revocación. No reutilices una clave maestra en todos los clientes.

- Si habrá varios usuarios, es preferible implementar cuentas y sesiones, y dejar las API Keys para integraciones de servidor a servidor.

### 8.5. Firewall, Nginx Proxy Manager y acceso remoto

En la red doméstica, UFW debe permitir el puerto 8000 del backend únicamente desde la Raspberry Pi (o desde la IP de origen que realmente utilice el contenedor de Nginx Proxy Manager). Para la publicación HTTPS, la Raspberry Pi será el único equipo que recibirá conexiones entrantes del router.

No abras el puerto 11434 de Ollama. Tampoco reenvíes el puerto 8000 de FastAPI directamente desde el router. El tráfico público debe pasar por Nginx Proxy Manager, TLS/HTTPS y la autenticación del backend.

Una API Key autentica a un cliente de servidor a servidor, pero por sí sola no cifra el tráfico ni reemplaza HTTPS, el firewall o los controles de uso. La interfaz ejecutada en el navegador tampoco debe contener una API Key maestra en JavaScript: para la interfaz implementa inicio de sesión y sesiones seguras.

## 9. Acceder desde fuera de casa con Raspberry Pi + DuckDNS + Nginx Proxy Manager

Esta guía asume que ya tienes una Raspberry Pi en la red doméstica con:

1.  Un contenedor Nginx que sirve los archivos de una carpeta en un puerto interno (por ejemplo, 8081, 8082, 8083 o uno nuevo que esté libre).

2.  Nginx Proxy Manager (NPM), que recibe los dominios y reenvía cada uno al puerto o servicio correspondiente.

3.  Un dominio DuckDNS que apunta a la IP pública de tu conexión, como en el ejemplo blog.minube.duckdns.org.

La Raspberry Pi actuará como **puerta de entrada HTTPS**. La laptop no necesita recibir conexiones públicas directamente: permanece en la red local y ejecuta Ollama y FastAPI.

### 9.1. Arquitectura concreta

Usaremos dos subdominios como ejemplo. Sustituye minube.duckdns.org por el dominio real que administras en DuckDNS y elige nombres que no estén ocupados.

| **Servicio** | **Dominio de ejemplo** | **Destino configurado en NPM** | **Función** |
|----|----|----|----|
| Interfaz web | ia.minube.duckdns.org | IP de Raspberry Pi, puerto del contenedor Nginx (por ejemplo, 8084) | Sirve HTML, CSS, JavaScript e imágenes de tu interfaz. |
| API de IA | api.minube.duckdns.org | IP LAN de la laptop, puerto 8000 | Reenvía las solicitudes al backend FastAPI. |

El puerto 8084 es solo un ejemplo: elige un puerto libre y publícalo en el contenedor Nginx de la interfaz. No es necesario crear otro contenedor si ya tienes una forma organizada de servir carpetas, pero conviene separar la web de la API.

![Publicación externa mediante Raspberry Pi y Nginx Proxy Manager](media/image2.png)

### 9.2. Fijar las direcciones IP privadas

Configura reservas DHCP en el router para que Raspberry Pi y laptop mantengan sus direcciones. Ejemplo ficticio:

```text
Raspberry Pi: 192.168.1.20
Laptop IA: 192.168.1.50
NPM: instalado en Raspberry Pi
FastAPI: 192.168.1.50:8000
Nginx web: Raspberry Pi:8084
```

Comprueba las direcciones reales con ip -br addr en cada equipo. Asegúrate de que la Raspberry Pi pueda alcanzar el backend de la laptop:

```bash
curl http://192.168.1.50:8000/health
```

Este endpoint /health es una ruta que deberás crear en FastAPI. Si todavía no existe, prueba temporalmente una ruta sencilla que hayas implementado. El contenedor NPM debe tener conectividad de red hacia la IP LAN de la laptop; si la prueba desde la Raspberry Pi anfitriona funciona pero el proxy falla, revisa la red Docker y las reglas del firewall.

### 9.3. Servir tu interfaz web desde un contenedor Nginx

Cuando programes la interfaz, genera los archivos estáticos finales (HTML, CSS, JavaScript, imágenes y fuentes). Colócalos en la carpeta que tengas montada como volumen dentro del contenedor Nginx de la Raspberry Pi.

Asigna a ese contenedor un puerto interno libre, por ejemplo 8084, publicado en la Raspberry Pi. El resultado local esperado es:

```text
http://IP_DE_LA_RASPBERRY:8084
```

Comprueba que la página cargue dentro de tu red antes de crear el Proxy Host. Mantén el contenedor aislado de Ollama: el contenedor de interfaz solo necesita servir archivos web.

### 9.4. Crear el Proxy Host para la interfaz

En el panel de Nginx Proxy Manager:

1.  Abre **Hosts → Proxy Hosts → Add Proxy Host**.

2.  En **Domain Names**, escribe ia.minube.duckdns.org (o el subdominio elegido).

3.  En **Scheme**, selecciona http si el contenedor Nginx sirve HTTP en la red local.

4.  En **Forward Hostname / IP**, escribe la IP LAN de la Raspberry Pi o el nombre del contenedor si ambos están en una red Docker compartida correctamente configurada.

5.  En **Forward Port**, escribe el puerto publicado por el contenedor de la interfaz, por ejemplo 8084.

6.  Activa **Block Common Exploits**.

7.  En **SSL**, solicita un certificado Let's Encrypt para ese dominio, activa **Force SSL** y guarda.

Usa la IP LAN de la Raspberry Pi como destino si el puerto del contenedor está publicado en el host. No uses localhost dentro de NPM para apuntar a otro contenedor: localhost dentro de un contenedor se refiere a ese mismo contenedor.

### 9.5. Crear el Proxy Host para FastAPI

Crea un segundo Proxy Host:

1.  En **Domain Names**, escribe api.minube.duckdns.org.

2.  En **Scheme**, selecciona http si FastAPI escucha en HTTP dentro de la LAN.

3.  En **Forward Hostname / IP**, escribe la IP LAN de la laptop, por ejemplo 192.168.1.50.

4.  En **Forward Port**, escribe 8000 (o el puerto real de FastAPI).

5.  Activa **Block Common Exploits**.

6.  En **SSL**, solicita un certificado Let's Encrypt, activa **Force SSL** y guarda.

7.  Activa **Websocket Support** solo si la aplicación implementa WebSockets. El streaming HTTP de texto no es lo mismo que WebSockets.

Para respuestas de IA en streaming mediante HTTP/SSE o StreamingResponse, revisa el comportamiento del proxy. Si Nginx acumula la respuesta y la entrega al final, desactiva el buffering para ese Proxy Host en la configuración avanzada:

```nginx
proxy_buffering off;
proxy_read_timeout 3600s;
proxy_send_timeout 3600s;
```

Aplica cambios de configuración avanzada con cuidado y comprueba que NPM pueda recargar Nginx sin errores. No añadas directivas repetidas o incompatibles sin revisar la configuración generada.

### 9.6. Router y DNS público

Para que el tráfico de Internet llegue a Nginx Proxy Manager:

- El registro DuckDNS debe apuntar a la IP pública actual de tu casa. El actualizador DuckDNS debe seguir funcionando cuando cambie esa IP.

- En el router, reenvía TCP 80 y 443 hacia la IP LAN de la Raspberry Pi que ejecuta NPM. El proyecto Nginx Proxy Manager indica esos puertos como los de entrada habituales para publicar servicios y emitir certificados HTTPS.

- No reenvíes los puertos 8084, 8000, 11434 ni el panel administrativo 81 desde Internet.

- Conserva el panel de administración de NPM accesible solo desde la LAN o mediante una VPN.

El puerto 80 puede ser necesario para la validación HTTP de Let's Encrypt y para redirigir a HTTPS. NPM también administra la terminación TLS y la renovación de certificados.

### 9.7. Configurar el backend para recibir solo al proxy

FastAPI debe escuchar en la red local para que Raspberry Pi pueda conectarse, por ejemplo en 0.0.0.0:8000. UFW debe aceptar ese puerto únicamente desde la IP de origen real del proxy. Normalmente será la IP LAN de la Raspberry Pi, pero compruébalo: una configuración Docker concreta puede cambiar la IP de origen observada por la laptop.

FastAPI debe validar sesiones para el navegador y API Keys para clientes externos de servidor a servidor. No incluyas una clave maestra en el JavaScript de la web: cualquier persona podría verla desde el navegador.

Como la interfaz y la API usan subdominios distintos, configura CORS en FastAPI para permitir únicamente el origen exacto de la interfaz, por ejemplo:

```text
https://ia.minube.duckdns.org
```

No uses \* como origen permitido cuando se utilicen cookies o credenciales. Si la sesión de navegador utiliza cookies, configura correctamente Secure, HttpOnly, SameSite, CORS con credenciales y protección contra CSRF. La API debe seguir validando los permisos en cada ruta privada.

Además, como FastAPI está detrás de NPM, configura Uvicorn/FastAPI para confiar los encabezados reenviados únicamente desde la IP o rango exacto que usa el proxy. No confíes indiscriminadamente en encabezados X-Forwarded-\* recibidos desde Internet. Consulta la guía oficial de FastAPI sobre aplicaciones detrás de un proxy antes de activar --proxy-headers o --forwarded-allow-ips.

### 9.8. Comprobar la publicación

Haz las pruebas en este orden:

1.  Desde la Raspberry Pi, abre la URL local del contenedor de interfaz.

2.  Desde la Raspberry Pi, comprueba que puede alcanzar la IP y el puerto de FastAPI en la laptop.

3.  Desde un dispositivo conectado a la red doméstica, abre https://ia.minube.duckdns.org.

4.  Comprueba que el frontend puede llamar a https://api.minube.duckdns.org y que CORS permite el origen esperado.

5.  Comprueba el inicio de sesión y envía una pregunta pequeña.

6.  Comprueba que la respuesta se transmite progresivamente y que el backend registra feedback.

7.  Desactiva el Wi-Fi del teléfono y repite la prueba usando datos móviles. Esta última prueba verifica el acceso desde fuera de casa.

Si funciona dentro de casa pero no desde datos móviles, revisa DNS DuckDNS, los reenvíos del router, el firewall del router, la IP pública y si tu proveedor usa CGNAT.

### 9.9. Comprobar CGNAT

El reenvío de puertos puede no funcionar si el proveedor de Internet coloca tu conexión detrás de CGNAT. Compara la dirección IPv4 WAN que muestra el router con la IP pública que ve un servicio externo. Si son distintas, o la WAN pertenece a rangos privados o al rango compartido 100.64.0.0/10, es posible que estés detrás de CGNAT.

Si tienes CGNAT, DuckDNS por sí solo no lo soluciona: el nombre puede apuntar a una IP, pero las conexiones entrantes no llegarán a tu router. En ese caso pregunta al proveedor por una IPv4 pública, o usa una VPN/red superpuesta como Tailscale o WireGuard con un punto de entrada accesible. No intentes resolverlo abriendo más puertos en el router.

### 9.10. Papel de WireGuard

WireGuard sigue siendo útil para entrar de forma privada a la red de casa y administrar la laptop, Raspberry Pi y NPM. No es obligatorio para visitar la interfaz pública si el dominio HTTPS funciona correctamente. También puede ser la alternativa preferida si deseas que la IA solo esté disponible para tus dispositivos, sin publicar la interfaz o API para todo Internet.

## 10. Seguridad básica

Antes de permitir el uso de la aplicación desde otros dispositivos:

- Mantén Ubuntu y Ollama actualizados.

- Mantén el puerto de Ollama accesible solo desde la propia laptop.

- Limita el acceso al backend mediante UFW.

- Protege FastAPI con autenticación. La API Key debe ser un secreto generado para la aplicación, nunca una clave incrustada en el frontend.

- Usa claves distintas por integración y revócalas cuando dejen de necesitarse.

- Si habrá varios usuarios, utiliza cuentas y sesiones en lugar de compartir una clave maestra.

- Usa contraseñas robustas y, para SSH, considera autenticación mediante claves.

- Publica únicamente los subdominios necesarios mediante Nginx Proxy Manager; no publiques los puertos internos de los contenedores, FastAPI, Ollama ni el panel administrativo de NPM.

- No guardes contraseñas ni secretos en el repositorio Git.

- No registres conversaciones privadas en logs sin una razón clara.

- Mantén copias de seguridad de la base de datos y de la configuración.

- Limita el tamaño de los mensajes y las solicitudes simultáneas para no agotar la RAM o la VRAM.

Ollama está diseñado para uso local y su API local no debe tratarse como un servicio público con autenticación incorporada. Por eso el backend y el cortafuegos son parte esencial de esta arquitectura.

## 11. Mantenimiento y operación

### Comprobar servicios

```bash
sudo systemctl status ollama
sudo systemctl status ssh
```

Cuando el backend tenga su propio servicio systemd, también habrá que comprobar su estado.

### Revisar los registros de Ollama

```bash
sudo journalctl -u ollama -n 100 --no-pager
```

### Vigilar recursos

```bash
htop
free -h
watch -n 1 nvidia-smi
```

nvidia-smi solo aplica cuando hay una GPU NVIDIA y su controlador está funcionando.

### Actualizar Ollama

Consulta las instrucciones oficiales vigentes. En Linux, la documentación de Ollama indica que se puede volver a ejecutar el instalador oficial para actualizar.

### Copias de seguridad

Haz copias de seguridad de:

- La base de datos de conversaciones, cuando exista.

- Los archivos de configuración de la aplicación.

- El código fuente del proyecto.

- Las instrucciones y configuraciones de despliegue.

Los modelos descargados pueden ocupar bastante espacio. No es obligatorio incluirlos en cada copia de seguridad si puedes volver a descargarlos; decide según tu conexión y el espacio disponible.

## 12. Orden de trabajo recomendado

Sigue este orden para no mezclar problemas de hardware, red, IA y programación.

| **Fase** | **Trabajo** | **Resultado que debe quedar comprobado** |
|----|----|----|
| 1 | Inventariar la laptop | Conocer RAM, CPU, GPU, VRAM y almacenamiento. |
| 2 | Preparar Ubuntu | Sistema actualizado, SSH y red estable. |
| 3 | Preparar energía y refrigeración | La laptop no se suspende inesperadamente y mantiene temperaturas adecuadas. |
| 4 | Instalar Ollama | Servicio activo al iniciar Ubuntu. |
| 5 | Elegir y probar un modelo | Modelo ejecutándose con consumo y velocidad medidos. |
| 6 | Probar la API local | /api/tags y /api/chat responden en localhost. |
| 7 | Diseñar el backend | Rutas, validaciones, almacenamiento y autenticación definidos. |
| 8 | Programar el chat propio | Interfaz conectada a FastAPI y con respuesta progresiva. |
| 9 | Añadir feedback | Pulgares, comentarios opcionales y registros vinculados a mensajes. |
| 10 | Proteger la API propia | Clave generada en el servidor y autenticación implementada en FastAPI. |
| 11 | Guardar conversaciones y valoraciones | Historial y feedback persistentes con SQLite, si se necesita. |
| 12 | Publicar en la red local | Acceso desde Raspberry Pi a FastAPI con reglas UFW. |
| 13 | Publicar la interfaz en Raspberry Pi | Contenedor Nginx separado para los archivos estáticos. |
| 14 | Configurar DuckDNS y Nginx Proxy Manager | Subdominios HTTPS separados para web y API. |
| 15 | Probar desde datos móviles | Confirmar el acceso externo y diagnosticar CGNAT si falla. |
| 16 | Configurar WireGuard (opcional) | Acceso privado para administración o alternativa no pública. |
| 17 | Evaluar y mantener | Revisar feedback, probar mejoras, hacer copias y actualizar servicios. |

## 13. Lista de comprobación

- [ ] Conozco la RAM, CPU, GPU, VRAM y espacio disponible.

- [ ] Ubuntu está actualizado.

- [ ] La laptop tiene una IP estable en la red local.

- [ ] SSH funciona desde otro equipo.

- [ ] La laptop no entra en suspensión durante el servicio.

- [ ] La refrigeración es adecuada para cargas largas.

- [ ] Ollama está instalado y arranca como servicio.

- [ ] Un modelo local responde correctamente.

- [ ] La API de Ollama funciona en 127.0.0.1:11434.

- [ ] El backend propio está definido y validará las peticiones.

- [ ] La interfaz web propia está planificada para conectarse al backend.

- [ ] Cada respuesta puede recibir pulgar arriba o abajo; después de cualquiera de los dos votos aparece un espacio para explicar qué estuvo bien o mal, y el feedback se guarda ligado al mensaje.

- [ ] El feedback puede revisarse antes de usarlo para modificar instrucciones o preparar entrenamiento.

- [ ] FastAPI valida una API Key para clientes externos; la clave no aparece en el código del frontend.

- [ ] UFW permite el puerto de FastAPI solo desde la Raspberry Pi o el origen real de NPM.

- [ ] El contenedor Nginx de la Raspberry Pi sirve la interfaz propia.

- [ ] NPM tiene un Proxy Host para el dominio de la interfaz y otro para la API.

- [ ] DuckDNS apunta a la IP pública actual y el router reenvía solo TCP 80/443 hacia la Raspberry Pi.

- [ ] Los certificados HTTPS están activos para ambos subdominios.

- [ ] Ollama no está expuesto directamente a la red ni a Internet.

- [ ] El dominio se ha probado desde una conexión móvil externa.

- [ ] WireGuard queda disponible como acceso privado adicional, si se necesita.

- [ ] Hay un plan de copias de seguridad.

## 14. Documentación oficial y referencias

Consulta estas fuentes antes de ejecutar cambios que dependan de versiones concretas:

- [Ollama para Linux: instalación](https://ollama.com/download/linux)

- [Ollama: introducción a la API](https://docs.ollama.com/api/introduction)

- [Ollama: API de chat](https://docs.ollama.com/api/chat)

- [Ollama: listar modelos instalados](https://docs.ollama.com/api/tags)

- [Ollama: compatibilidad de hardware y GPU](https://docs.ollama.com/gpu)

- [Ollama: preguntas frecuentes, configuración de red y variables de entorno](https://docs.ollama.com/faq)

- [Ubuntu Server: cortafuegos UFW](https://ubuntu.com/server/docs/security-firewall/)

- [Ubuntu Server: OpenSSH](https://ubuntu.com/server/docs/service-openssh/)

- [Ubuntu: comportamiento al cerrar la tapa](https://help.ubuntu.com/stable/ubuntu-help/power-closelid.html.en)

- [MDN: Fetch API y lectura progresiva de respuestas](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch.)

- [Ollama: autenticación y diferencia entre API local y API cloud](https://docs.ollama.com/api/authentication)

- [FastAPI: herramientas de seguridad](https://fastapi.tiangolo.com/tutorial/security/)

- [FastAPI: APIKeyHeader](https://fastapi.tiangolo.com/reference/security/)

- [Nginx Proxy Manager: documentación y guía](https://nginxproxymanager.com/guide/)

- [Nginx Proxy Manager: repositorio y guía de publicación de servicios](https://github.com/NginxProxyManager/nginx-proxy-manager)

- [FastAPI: detrás de un proxy](https://fastapi.tiangolo.com/advanced/behind-a-proxy/)

## 15. Ficha de datos para completar con el agente de IA

Antes de seleccionar el modelo y cerrar la configuración, completa esta ficha. El agente debe ayudarte a obtener los datos mediante comandos de solo lectura o consultando la configuración actual. No debe inventar valores ni realizar cambios de red hasta conocer las direcciones y servicios existentes.

| **Dato necesario** | **Valor por completar** | **Cómo obtenerlo o verificarlo** |
|----|----|----|
| Versión de Ubuntu | Pendiente | lsb_release -a |
| Procesador y arquitectura | Pendiente | lscpu |
| Memoria RAM total | Pendiente | free -h |
| GPU y memoria de vídeo (VRAM) | Pendiente / no aplica | lspci y, si es NVIDIA, nvidia-smi |
| Espacio libre en disco | Pendiente | df -h |
| Conexión de la laptop | Ethernet / Wi-Fi | Comprobar interfaz de red y estabilidad |
| Acceso externo y CGNAT | Pendiente | Comparar la IP WAN del router con la IP pública |
| IP LAN de Raspberry Pi y laptop; puerto del contenedor Nginx | Pendiente | ip -br addr en ambos equipos y revisar puertos ocupados |
| Subdominios de interfaz y API | Pendiente | Confirmar los nombres DuckDNS reservados para cada servicio |

Con estos datos se podrá elegir un modelo realista y ajustar la configuración a la laptop, sin instalar componentes innecesarios ni alterar los servicios que ya funcionan en la Raspberry Pi.
