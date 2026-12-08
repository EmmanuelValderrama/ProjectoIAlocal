# Datos y notas del proyecto

> Archivo de trabajo para registrar direcciones IP, puertos, dominios, hardware, servicios, pruebas y cambios del proyecto.
>
> **Última actualización:** 6 de diciembre de 2026

## Cómo usar este archivo

- Sustituye cada `Pendiente` por el dato real en cuanto lo conozcas.
- Anota la fecha de cada cambio importante en el registro final.
- No escribas contraseñas, API Keys ni secretos en este archivo. Anota únicamente **dónde están guardados** (por ejemplo, «gestor de contraseñas, entrada Servidor IA»).
- Si un dato no aplica, escribe `No aplica` en lugar de dejarlo vacío.
- Mantén este archivo junto al plan y actualízalo después de cada fase. El plan está en `referencias/Plan_de_implementacion_de_un_servidor_de_IA_local.md`.

---

## 1. Resumen rápido

| Dato | Valor |
|---|---|
| Nombre del proyecto | Servidor de IA local |
| Fecha de inicio | Pendiente |
| Estado actual | Pendiente (planificación / instalación / pruebas / en producción) |
| Laptop servidor (hostname) | Pendiente |
| IP LAN de la laptop | Pendiente |
| Raspberry Pi (hostname) | Pendiente |
| IP LAN de la Raspberry Pi | Pendiente |
| Dominio principal en DuckDNS | Pendiente |
| URL de la interfaz web | Pendiente |
| URL de la API | Pendiente |
| Modelo de IA en uso | Pendiente |
| Última copia de seguridad | Pendiente |

---

## 2. Hardware de la laptop servidor

| Componente | Dato | Cómo obtenerlo |
|---|---|---|
| Marca y modelo | Pendiente | Etiqueta del equipo o `sudo dmidecode -s system-product-name` |
| Número de serie | Pendiente | Etiqueta del equipo o `sudo dmidecode -s system-serial-number` |
| Procesador (CPU) | Pendiente | `lscpu` |
| Núcleos / hilos | Pendiente | `lscpu` |
| RAM total | Pendiente | `free -h` |
| Tipo y velocidad de RAM | Pendiente | `sudo dmidecode -t memory` |
| GPU | Pendiente | `lspci \| grep -i -E 'vga\|3d\|display'` |
| VRAM | Pendiente | `nvidia-smi` (NVIDIA) o ficha del equipo |
| Disco principal (tipo y tamaño) | Pendiente | `lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS` |
| Espacio libre | Pendiente | `df -h` |
| Conexión de red | Pendiente (Ethernet / Wi-Fi) | `ip -br link` |
| Estado de la batería | Pendiente | `upower -i $(upower -e \| grep BAT)` |
| Temperatura en reposo | Pendiente | `sensors` (si está instalado) |
| Temperatura bajo carga | Pendiente | `sensors` durante una prueba |
| ¿Se puede cerrar la tapa sin suspender? | Pendiente | Configuración de energía de Ubuntu |

### Notas del hardware

- Pendiente

---

## 3. Sistema operativo y software base

| Dato | Valor | Comando |
|---|---|---|
| Versión de Ubuntu | Pendiente | `lsb_release -a` |
| Kernel | Pendiente | `uname -r` |
| Arquitectura | Pendiente | `uname -m` |
| Entorno de escritorio | Pendiente | `echo $XDG_CURRENT_DESKTOP` |
| Hostname | Pendiente | `hostnamectl` |
| Zona horaria | Pendiente | `timedatectl` |
| Usuario principal | Pendiente | `whoami` |
| Versión de Python | Pendiente | `python3 --version` |
| Versión de Git | Pendiente | `git --version` |
| Versión de Ollama | Pendiente | `ollama --version` |
| Versión de Docker (si aplica) | Pendiente | `docker --version` |
| Servicio SSH activo | Pendiente (sí / no) | `systemctl status ssh` |
| Servicio Ollama activo | Pendiente (sí / no) | `systemctl status ollama` |
| Servicio FastAPI activo | Pendiente (sí / no) | `systemctl status NOMBRE_DEL_SERVICIO` |

### Notas del sistema

- Pendiente

---

## 4. Red local

### 4.1 Router

| Dato | Valor |
|---|---|
| Marca y modelo del router | Pendiente |
| IP del router (puerta de enlace) | Pendiente |
| Rango de la red local | Pendiente (ejemplo: `192.168.1.0/24`) |
| Rango DHCP | Pendiente |
| DNS configurado | Pendiente |
| Panel de administración | Pendiente (URL o IP) |
| ¿Reserva DHCP configurada? | Pendiente (sí / no) |

Comandos útiles en Ubuntu:

```bash
ip route | grep default
ip -br addr
resolvectl status
```

### 4.2 Direcciones reservadas

| Equipo | Hostname | IP LAN | Dirección MAC | Reserva DHCP |
|---|---|---|---|---|
| Laptop servidor | Pendiente | Pendiente | Pendiente | Pendiente |
| Raspberry Pi | Pendiente | Pendiente | Pendiente | Pendiente |
| Otros equipos | Pendiente | Pendiente | Pendiente | Pendiente |

Comandos para obtener la MAC y la IP:

```bash
ip -br link
ip -br addr
```

### 4.3 Notas de red

- Pendiente

---

## 5. Raspberry Pi

| Dato | Valor |
|---|---|
| Modelo | Pendiente |
| RAM | Pendiente |
| Sistema operativo | Pendiente |
| Hostname | Pendiente |
| IP LAN | Pendiente |
| Dirección MAC | Pendiente |
| Usuario principal | Pendiente |
| Almacenamiento | Pendiente |
| Docker instalado | Pendiente (sí / no) |
| Nginx Proxy Manager instalado | Pendiente (sí / no) |
| Puerto del panel de NPM | Pendiente (por defecto 81) |
| ¿NPM accesible solo desde la LAN? | Pendiente (sí / no) |

Comandos útiles en la Raspberry Pi:

```bash
hostnamectl
ip -br addr
docker ps
docker ps -a
docker volume ls
docker network ls
```

### Notas de la Raspberry Pi

- Pendiente

---

## 6. Puertos y servicios

| Servicio | Equipo | Puerto | Dirección de escucha | ¿Expuesto a Internet? | Notas |
|---|---|---|---|---|---|
| SSH | Laptop | 22 | Pendiente | Pendiente | Permitido en UFW |
| Ollama | Laptop | 11434 | `127.0.0.1` | **No** | Solo acceso local |
| FastAPI | Laptop | 8000 | Pendiente | Solo mediante NPM | Puerto propuesto |
| Interfaz web (Nginx) | Raspberry Pi | 8084 | Pendiente | Solo mediante NPM | Puerto de ejemplo |
| Nginx Proxy Manager (panel) | Raspberry Pi | 81 | Pendiente | **No** | Solo LAN o VPN |
| HTTP | Raspberry Pi | 80 | Pendiente | Sí | Redirección a HTTPS |
| HTTPS | Raspberry Pi | 443 | Pendiente | Sí | Entrada pública |
| Otros | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

Comandos para comprobar puertos:

```bash
sudo ss -tulpn
sudo ufw status verbose
```

### Notas de puertos

- Pendiente

---

## 7. Dominios y DNS

| Dato | Valor |
|---|---|
| Proveedor de DNS dinámico | DuckDNS |
| Dominio principal | Pendiente (ejemplo: `minube.duckdns.org`) |
| Token de DuckDNS | Guardado en: Pendiente (no escribir el token aquí) |
| Subdominio de la interfaz | Pendiente (ejemplo: `ia.minube.duckdns.org`) |
| Subdominio de la API | Pendiente (ejemplo: `api.minube.duckdns.org`) |
| IP pública actual | Pendiente |
| ¿Hay CGNAT? | Pendiente (sí / no / no comprobado) |
| Última comprobación de IP pública | Pendiente |

Comandos útiles:

```bash
curl -s https://api.ipify.org
curl -s https://ifconfig.me
```

Compara la IP pública anterior con la dirección WAN que muestra el router. Si no coinciden, revisa la sección de CGNAT del plan.

### Notas de dominios

- Pendiente

---

## 8. Router: reenvío de puertos

| Puerto externo | Puerto interno | IP destino | Protocolo | Estado | Notas |
|---|---|---|---|---|---|
| 80 | 80 | IP de la Raspberry Pi | TCP | Pendiente | Let's Encrypt / HTTP |
| 443 | 443 | IP de la Raspberry Pi | TCP | Pendiente | HTTPS |
| Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

> **Importante:** no reenviar 22, 81, 8000, 8084 ni 11434 desde Internet.

### Notas del router

- Pendiente

---

## 9. Nginx Proxy Manager

### 9.1 Proxy Host de la interfaz

| Campo | Valor |
|---|---|
| Domain Names | Pendiente |
| Scheme | Pendiente (http / https) |
| Forward Hostname / IP | Pendiente |
| Forward Port | Pendiente |
| Block Common Exploits | Pendiente (sí / no) |
| Websockets Support | Pendiente (sí / no) |
| Certificado SSL | Pendiente (fecha de emisión y caducidad) |
| Force SSL | Pendiente (sí / no) |
| Configuración avanzada | Pendiente |

### 9.2 Proxy Host de la API

| Campo | Valor |
|---|---|
| Domain Names | Pendiente |
| Scheme | Pendiente (http / https) |
| Forward Hostname / IP | Pendiente |
| Forward Port | Pendiente |
| Block Common Exploits | Pendiente (sí / no) |
| Websockets Support | Pendiente (sí / no) |
| Certificado SSL | Pendiente (fecha de emisión y caducidad) |
| Force SSL | Pendiente (sí / no) |
| Configuración avanzada | Pendiente |

### 9.3 Notas de NPM

- Pendiente

---

## 10. Ollama y modelos

| Dato | Valor |
|---|---|
| Versión de Ollama | Pendiente |
| Directorio de modelos | Pendiente (por defecto `~/.ollama/models`) |
| Modelo principal | Pendiente |
| Modelos instalados | Pendiente |
| Modelo en GPU / CPU | Pendiente |

### 10.1 Modelos probados

| Modelo | Tamaño | Cuantización | RAM usada | VRAM usada | Velocidad aproximada | Fecha de prueba | Resultado |
|---|---|---|---|---|---|---|---|
| Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |
| Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

Comandos útiles:

```bash
ollama --version
ollama list
ollama ps
watch -n 1 nvidia-smi
```

### Notas de Ollama

- Pendiente

---

## 11. Backend FastAPI

| Dato | Valor |
|---|---|
| Carpeta del proyecto | Pendiente |
| Repositorio Git | Pendiente |
| Entorno virtual | Pendiente (ruta) |
| Archivo `.env` | Pendiente (ruta; no pegar su contenido aquí) |
| Servicio systemd | Pendiente (nombre) |
| Puerto | Pendiente (por defecto 8000) |
| Ruta de salud | Pendiente (por defecto `/api/health` o `/health`) |
| Origen permitido en CORS | Pendiente |
| Método de autenticación | Pendiente (API Key / sesiones) |
| Base de datos | Pendiente (ruta de SQLite) |
| Carpeta de registros (logs) | Pendiente |

Comandos útiles:

```bash
sudo systemctl status NOMBRE_DEL_SERVICIO
sudo journalctl -u NOMBRE_DEL_SERVICIO -n 100 --no-pager
```

### Notas del backend

- Pendiente

---

## 12. Frontend

| Dato | Valor |
|---|---|
| Carpeta del proyecto | Pendiente |
| Repositorio Git | Pendiente |
| Framework o tecnología | Pendiente |
| Carpeta de archivos estáticos | Pendiente |
| Contenedor Nginx | Pendiente (nombre) |
| Puerto local | Pendiente (por ejemplo, 8084) |
| URL local de prueba | Pendiente |
| Estado | Pendiente (sin empezar / en desarrollo / terminado) |

### Notas del frontend

- Pendiente

---

## 13. API Keys y secretos

> **No escribas aquí el valor de ninguna clave.** Registra solo el nombre, dónde está guardada y cuándo se cambió.

| Secreto | Dónde está guardado | Fecha de creación | Última rotación | Notas |
|---|---|---|---|---|
| `APP_API_KEY` del backend | Pendiente | Pendiente | Pendiente | Pendiente |
| Token de DuckDNS | Pendiente | Pendiente | Pendiente | Pendiente |
| Contraseña del panel de NPM | Pendiente | Pendiente | Pendiente | Pendiente |
| Contraseña de SSH | Pendiente | Pendiente | Pendiente | Pendiente |
| Otros | Pendiente | Pendiente | Pendiente | Pendiente |

### Notas de seguridad

- Pendiente

---

## 14. Reglas de firewall (UFW)

| Regla | Origen permitido | Puerto | Protocolo | Motivo | Estado |
|---|---|---|---|---|---|
| OpenSSH | Pendiente | 22 | TCP | Administración remota | Pendiente |
| FastAPI | IP de la Raspberry Pi | 8000 | TCP | Acceso del proxy | Pendiente |
| Otras | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

Comandos útiles:

```bash
sudo ufw status verbose
sudo ufw status numbered
```

### Notas del firewall

- Pendiente

---

## 15. Contenedores Docker

| Contenedor | Equipo | Imagen | Puertos | Volúmenes | Notas |
|---|---|---|---|---|---|
| nginx-proxy-manager | Raspberry Pi | Pendiente | Pendiente | Pendiente | Pendiente |
| nginx-interfaz | Raspberry Pi | Pendiente | Pendiente | Pendiente | Pendiente |
| Otros | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

Comandos útiles:

```bash
docker ps
docker inspect NOMBRE_DEL_CONTENEDOR
docker logs --tail 100 NOMBRE_DEL_CONTENEDOR
```

### Notas de Docker

- Pendiente

---

## 16. Copias de seguridad

| Qué se copia | Dónde se guarda | Frecuencia | Última copia | Última prueba de restauración |
|---|---|---|---|---|
| Base de datos de conversaciones | Pendiente | Pendiente | Pendiente | Pendiente |
| Configuración del backend (`.env`) | Pendiente | Pendiente | Pendiente | Pendiente |
| Código fuente | Pendiente | Pendiente | Pendiente | Pendiente |
| Configuración de NPM | Pendiente | Pendiente | Pendiente | Pendiente |
| Documentación | Pendiente | Pendiente | Pendiente | Pendiente |

### Notas de copias de seguridad

- Pendiente

---

## 17. Pruebas de rendimiento y funcionamiento

| Fecha | Prueba | Modelo | Resultado | Tiempo / velocidad | Observaciones |
|---|---|---|---|---|---|
| Pendiente | Respuesta simple | Pendiente | Pendiente | Pendiente | Pendiente |
| Pendiente | Conversación larga | Pendiente | Pendiente | Pendiente | Pendiente |
| Pendiente | Varias solicitudes simultáneas | Pendiente | Pendiente | Pendiente | Pendiente |
| Pendiente | Acceso desde la LAN | Pendiente | Pendiente | Pendiente | Pendiente |
| Pendiente | Acceso desde datos móviles | Pendiente | Pendiente | Pendiente | Pendiente |

### Notas de las pruebas

- Pendiente

---

## 18. Problemas encontrados y soluciones

| Fecha | Problema | Causa | Solución aplicada | Estado |
|---|---|---|---|---|
| Pendiente | Pendiente | Pendiente | Pendiente | Pendiente (abierto / resuelto) |

### Notas adicionales

- Pendiente

---

## 19. Registro de cambios

| Fecha | Cambio realizado | Motivo | ¿Cómo revertirlo? |
|---|---|---|---|
| Pendiente | Pendiente | Pendiente | Pendiente |

---

## 20. Pendientes

- [ ] Completar los datos de hardware de la laptop.
- [ ] Reservar las IP en el router.
- [ ] Anotar las direcciones MAC de la laptop y la Raspberry Pi.
- [ ] Confirmar los subdominios de DuckDNS.
- [ ] Crear los Proxy Hosts en Nginx Proxy Manager.
- [ ] Elegir y probar el modelo de IA.
- [ ] Definir la API Key del backend y guardarla en un lugar seguro.
- [ ] Configurar las reglas de UFW.
- [ ] Documentar las copias de seguridad.
- [ ] Probar el acceso desde datos móviles.
- [ ] Otros: Pendiente.

---

## 21. Comandos de consulta rápida

### Laptop servidor (Ubuntu)

```bash
hostnamectl
lsb_release -a
lscpu
free -h
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS
df -h
ip -br link && ip -br addr
ip route | grep default
sudo ufw status verbose
sudo ss -tulpn
ollama --version
ollama list
ollama ps
sudo systemctl status ollama
sudo journalctl -u ollama -n 100 --no-pager
```

### Raspberry Pi

```bash
hostnamectl
ip -br addr
docker ps
docker ps -a
docker volume ls
docker network ls
```

### Comprobar la IP pública y el dominio

```bash
curl -s https://api.ipify.org
getent hosts ia.minube.duckdns.org
getent hosts api.minube.duckdns.org
```

---

## 22. Referencias y contactos

| Recurso | Enlace o dato |
|---|---|
| Plan del proyecto | `../referencias/Plan_de_implementacion_de_un_servidor_de_IA_local.md` |
| Documentación de Ollama | <https://docs.ollama.com/> |
| Documentación de FastAPI | <https://fastapi.tiangolo.com/> |
| Documentación de Nginx Proxy Manager | <https://nginxproxymanager.com/guide/> |
| Panel de DuckDNS | <https://www.duckdns.org/> |
| Proveedor de Internet | Pendiente |
| Contacto del proveedor | Pendiente |

---

## 23. Notas libres

- Pendiente
