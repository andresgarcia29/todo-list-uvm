# 📝 ToDo List — Tutorial paso a paso

Bienvenida, bienvenido. Este tutorial te lleva **desde cero** (sin saber qué es una terminal) hasta tener **tu propia página publicada en internet** con un link que puedes compartir.

No necesitas saber programar. Solo sigue los pasos **en orden** y no te saltes ninguno.

---

## 🗺️ Mapa del tutorial

**Parte 1 — Preparar tu computadora y correr el proyecto**

1. [¿Qué es la terminal y cómo abrirla?](#1-qué-es-la-terminal-y-cómo-abrirla)
2. [Instalar Git](#2-instalar-git)
3. [Crear tu cuenta de GitHub](#3-crear-tu-cuenta-de-github)
4. [Presentarte con Git (nombre y correo)](#4-presentarte-con-git-nombre-y-correo)
5. [Crear y agregar tu llave SSH](#5-crear-y-agregar-tu-llave-ssh)
6. [Hacer tu copia del proyecto (Fork)](#6-hacer-tu-copia-del-proyecto-fork)
7. [Clonar tu repositorio](#7-clonar-tu-repositorio)
8. [Instalar Docker Desktop](#8-instalar-docker-desktop)
9. [Correr el proyecto](#9-correr-el-proyecto)
10. [Abrir el proyecto en VS Code y conocer su estructura](#10-abrir-el-proyecto-en-vs-code-y-conocer-su-estructura)
11. [Tu primer cambio y tu primer commit](#11-tu-primer-cambio-y-tu-primer-commit)

**Parte 2 — Publicar tu página en internet (CI/CD con GitHub Pages)**

12. [¿Qué es CI/CD?](#12-qué-es-cicd)
13. [Activar GitHub Pages](#13-activar-github-pages)
14. [Activar GitHub Actions](#14-activar-github-actions)
15. [Publicar: commit y push a main](#15-publicar-commit-y-push-a-main)
16. [Ver tu página y compartir el link](#16-ver-tu-página-y-compartir-el-link)

**Extras**

- [🆘 Problemas comunes](#-problemas-comunes)
- [📖 Glosario](#-glosario)
- [🧾 Resumen de comandos](#-resumen-de-comandos)

---

## Antes de empezar: cómo leer este tutorial

- Cuando veas un bloque gris como este, es un **comando**. Lo copias, lo pegas en la terminal y presionas **Enter**:

  ```bash
  git --version
  ```

- Donde diga `TU-USUARIO`, cámbialo por **tu** usuario de GitHub. Donde diga `tu-correo@ejemplo.com`, pon **tu** correo.
- Las secciones con 🪟 son **solo para Windows** y las de 🍎 son **solo para Mac**. Lee solo la tuya.
- ✅ te dice **cómo saber que el paso funcionó**. Si no ves lo que dice, no avances: revisa [Problemas comunes](#-problemas-comunes).

---

# PARTE 1 — Preparar tu computadora y correr el proyecto

## 1. ¿Qué es la terminal y cómo abrirla?

La **terminal** es una ventana donde le das órdenes a tu computadora **escribiendo** en lugar de hacer clic. Parece intimidante, pero solo vas a usar unos pocos comandos.

### 🍎 Mac

1. Presiona `Cmd ⌘ + Espacio` (abre Spotlight).
2. Escribe **Terminal** y presiona **Enter**.

### 🪟 Windows

En Windows vamos a usar **Git Bash**, una terminal que se instala junto con Git (paso 2). Así, **todos los comandos de este tutorial son idénticos en Windows y en Mac**.

> ⚠️ **Windows:** no uses "Símbolo del sistema" (CMD) ni PowerShell para este tutorial. Usa siempre **Git Bash**.

### Tus primeros comandos

Prueba estos (después de instalar Git si estás en Windows):

| Comando | Qué hace |
|---|---|
| `pwd` | Te dice **en qué carpeta estás** ("print working directory"). |
| `ls` | **Lista** los archivos y carpetas de donde estás. |
| `cd nombre-carpeta` | **Entra** a una carpeta ("change directory"). |
| `cd ..` | **Sale** a la carpeta de arriba. |
| `cd ~` | Te lleva a tu **carpeta personal** (home). |

💡 **Trucos que te van a ahorrar tiempo:**

- Presiona la tecla **Tab** para autocompletar nombres de carpetas.
- Presiona la **flecha ↑** para repetir el último comando.
- Para **pegar** en la terminal: 🍎 `Cmd + V` · 🪟 Git Bash: `Shift + Insert` o clic derecho → **Paste**.
- Si algo se queda "trabado", presiona `Ctrl + C` para detenerlo.

---

## 2. Instalar Git

**Git** es un programa que guarda el historial de cambios de tu código, como un "Ctrl + Z" súper poderoso que además te deja compartir tu trabajo.

### 🍎 Mac

1. Abre la Terminal y escribe:

   ```bash
   git --version
   ```

2. Si ya tienes Git, verás algo como `git version 2.x.x`. ¡Listo, pasa al paso 3!
3. Si no lo tienes, aparecerá una ventana que dice que necesitas las **"herramientas de línea de comandos para desarrolladores"**. Haz clic en **Instalar** y espera (puede tardar 5–15 minutos).
4. Cuando termine, vuelve a escribir `git --version`.

### 🪟 Windows

1. Entra a **https://git-scm.com/downloads/win** y descarga el instalador (**64-bit Git for Windows Setup**).
2. Ábrelo y haz clic en **Next** en todas las pantallas. Las opciones que vienen marcadas por defecto están bien.
3. Cuando termine, presiona la tecla **Windows**, escribe **Git Bash** y ábrelo.
4. En Git Bash escribe:

   ```bash
   git --version
   ```

✅ **Funcionó si** ves `git version 2.x.x` (el número exacto no importa).

---

## 3. Crear tu cuenta de GitHub

**GitHub** es una página web donde se guardan proyectos de Git en internet. Piensa en Git como la "cámara" que toma fotos de tu código y GitHub como el "álbum en la nube".

1. Entra a **https://github.com/signup**.
2. Escribe tu correo (puedes usar el de la universidad), una contraseña y un **nombre de usuario**.
   - 💡 Elige un usuario profesional (por ejemplo `ana-garcia` y no `xX_gamer_Xx`). Lo verán futuros empleadores.
3. Resuelve el captcha y confirma tu correo con el código que te llega.
4. GitHub te pedirá activar la **verificación en dos pasos (2FA)**. Hazlo: es obligatoria para subir código. Puedes usar una app como Google Authenticator o Microsoft Authenticator.

✅ **Funcionó si** puedes entrar a `https://github.com/TU-USUARIO` y ver tu perfil.

> 🎓 **Bonus:** con tu correo de la universidad puedes pedir el **GitHub Student Developer Pack** (gratis) en https://education.github.com/pack.

---

## 4. Presentarte con Git (nombre y correo)

Git necesita saber quién eres para firmar tus cambios. Esto se hace **una sola vez** por computadora.

En la terminal (🍎 Terminal · 🪟 Git Bash), escribe estos tres comandos, uno por uno, **cambiando tus datos**:

```bash
git config --global user.name "Tu Nombre Apellido"
git config --global user.email "tu-correo@ejemplo.com"
git config --global init.defaultBranch main
```

> ⚠️ Usa **el mismo correo** con el que creaste tu cuenta de GitHub.

Para revisar que quedó bien:

```bash
git config --global --list
```

✅ **Funcionó si** ves tu `user.name` y tu `user.email` en la lista.

---

## 5. Crear y agregar tu llave SSH

Para que GitHub te deje **descargar y subir** código sin pedirte contraseña cada vez, usamos una **llave SSH**.

Imagina un candado y su llave:

- 🔐 La **llave pública** (`.pub`) es el candado. Se la das a GitHub. No pasa nada si alguien la ve.
- 🔑 La **llave privada** es la llave. Se queda **solo en tu computadora**. **Nunca la compartas con nadie.**

### 5.1 Crear la llave

En la terminal (🍎 Terminal · 🪟 Git Bash):

```bash
ssh-keygen -t ed25519 -C "tu-correo@ejemplo.com"
```

Te va a hacer tres preguntas:

1. `Enter file in which to save the key` → presiona **Enter** (usa la ubicación por defecto).
2. `Enter passphrase` → presiona **Enter** (sin contraseña) o escribe una que recuerdes.
   - 💡 Cuando escribes la contraseña **no se ve nada en pantalla**. Es normal, sí se está escribiendo.
3. `Enter same passphrase again` → repítela (o **Enter** otra vez).

✅ **Funcionó si** ves un dibujo raro dentro de un recuadro (se llama *randomart*). ¡Tu llave está creada!

### 5.2 Copiar la llave pública

🍎 **Mac:**

```bash
pbcopy < ~/.ssh/id_ed25519.pub
```

🪟 **Windows (Git Bash):**

```bash
clip < ~/.ssh/id_ed25519.pub
```

Estos comandos no muestran nada en pantalla: la llave ya está **copiada en tu portapapeles**, como si hubieras hecho `Ctrl + C`.

> Si quieres verla, escribe `cat ~/.ssh/id_ed25519.pub`. Debe empezar con `ssh-ed25519 AAAA...` y terminar con tu correo.

### 5.3 Pegarla en GitHub

1. Entra a **https://github.com/settings/keys** (o: tu foto arriba a la derecha → **Settings** → **SSH and GPG keys**).
2. Haz clic en el botón verde **New SSH key**.
3. **Title:** ponle un nombre que identifique tu computadora, por ejemplo `Laptop de Ana`.
4. **Key type:** deja `Authentication Key`.
5. **Key:** pega tu llave (🍎 `Cmd + V` · 🪟 `Ctrl + V`).
6. Haz clic en **Add SSH key** (te puede pedir tu código de 2FA).

### 5.4 Probar la conexión

```bash
ssh -T git@github.com
```

La primera vez te preguntará:

```
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

Escribe **`yes`** (la palabra completa) y presiona **Enter**.

✅ **Funcionó si** ves:

```
Hi TU-USUARIO! You've successfully authenticated, but GitHub does not provide shell access.
```

(Ese "does not provide shell access" es normal. Lo importante es el **Hi TU-USUARIO!**)

---

## 6. Hacer tu copia del proyecto (Fork)

El proyecto original vive en la cuenta del profesor: **https://github.com/andresgarcia29/todo-list-uvm**

Tú **no puedes modificar** el proyecto del profesor, pero sí puedes hacer **tu propia copia** en tu cuenta. Eso se llama **Fork**. Tu copia es tuya: la puedes modificar y publicar como quieras.

1. Entra a **https://github.com/andresgarcia29/todo-list-uvm**.
2. Arriba a la derecha haz clic en **Fork**.
3. Deja el nombre como está (`todo-list-uvm`) y haz clic en **Create fork**.

✅ **Funcionó si** el navegador te lleva a `https://github.com/TU-USUARIO/todo-list-uvm` y arriba dice *"forked from andresgarcia29/todo-list-uvm"*.

---

## 7. Clonar tu repositorio

**Clonar** = descargar **tu** repositorio de GitHub a tu computadora, con todo su historial.

### 7.1 Copiar la dirección SSH

1. En tu fork (`https://github.com/TU-USUARIO/todo-list-uvm`) haz clic en el botón verde **<> Code**.
2. Selecciona la pestaña **SSH**.
3. Copia la dirección. Se ve así: `git@github.com:TU-USUARIO/todo-list-uvm.git`

> ⚠️ Asegúrate de que diga **TU** usuario y no `andresgarcia29`. Si clonas el del profesor, no podrás subir tus cambios.

### 7.2 Clonar

Primero creamos una carpeta para tus proyectos y entramos en ella:

```bash
cd ~
mkdir proyectos
cd proyectos
```

> Si `mkdir` dice que la carpeta ya existe (`File exists`), no pasa nada, sigue con `cd proyectos`.

Ahora clona (pega **tu** dirección):

```bash
git clone git@github.com:TU-USUARIO/todo-list-uvm.git
```

Entra a la carpeta del proyecto:

```bash
cd todo-list-uvm
```

✅ **Funcionó si** al escribir `ls` ves archivos como `README.md`, `package.json`, `Dockerfile` y la carpeta `src`.

---

## 8. Instalar Docker Desktop

Este proyecto es una página web hecha con **React** y **Vite**. Para correrla normalmente necesitarías instalar Node.js, npm y varias librerías con las versiones exactas. **Docker** hace eso por ti: crea una "cajita" (contenedor) con todo listo, igual en todas las computadoras. Así evitamos el clásico *"en mi compu sí funciona"*.

### 🍎 Mac

1. Averigua qué procesador tienes: menú  → **Acerca de esta Mac**.
   - Si dice **Chip Apple M1/M2/M3/M4…** → descarga la versión **Apple Silicon**.
   - Si dice **Procesador Intel** → descarga la versión **Intel**.
2. Descarga desde **https://www.docker.com/products/docker-desktop/**.
3. Abre el `.dmg` y arrastra **Docker** a la carpeta **Aplicaciones**.
4. Abre **Docker** desde Aplicaciones, acepta los términos. Puedes saltarte el inicio de sesión (**Skip**).

### 🪟 Windows

1. Descarga desde **https://www.docker.com/products/docker-desktop/** (**Download for Windows – AMD64**).
2. Ejecuta el instalador. Deja marcada la opción **Use WSL 2 instead of Hyper-V**.
3. **Reinicia** la computadora cuando te lo pida.
4. Abre **Docker Desktop**, acepta los términos. Puedes saltarte el inicio de sesión (**Skip**).
5. Si te aparece un error sobre **WSL**, abre **PowerShell como administrador** (clic derecho → *Ejecutar como administrador*), escribe `wsl --install`, presiona Enter y reinicia.

### Comprobar

Con **Docker Desktop abierto**, en la terminal escribe:

```bash
docker --version
docker compose version
```

✅ **Funcionó si** ambos comandos responden con un número de versión.

> ⚠️ **Importante:** Docker Desktop debe estar **abierto** (la ballena 🐳 en la barra de menú o junto al reloj) cada vez que quieras correr el proyecto.

---

## 9. Correr el proyecto

Asegúrate de estar **dentro de la carpeta del proyecto** (`pwd` debe terminar en `/todo-list-uvm`). Si no, escribe `cd ~/proyectos/todo-list-uvm`.

Ahora:

```bash
docker compose up --build
```

La **primera vez** tarda unos minutos porque descarga Node.js e instala las librerías. Las siguientes veces es mucho más rápido.

✅ **Funcionó si** al final ves algo como:

```
web-1  |   VITE v7.x.x  ready in 500 ms
web-1  |   ➜  Local:   http://localhost:5173/
```

Abre tu navegador en **http://localhost:5173** y verás la aplicación de tareas. 🎉

**Cosas importantes:**

- La terminal se queda "ocupada" mostrando mensajes: **es normal**, ahí está corriendo tu servidor. No la cierres mientras trabajas.
- Para **detener** el proyecto: en esa terminal presiona `Ctrl + C`.
- Para volver a correrlo otro día: abre Docker Desktop, entra a la carpeta y escribe `docker compose up`.
- `localhost` significa "mi propia computadora". Ese link **solo funciona en tu compu**; en la Parte 2 obtendrás un link que funciona para todo el mundo.

---

## 10. Abrir el proyecto en VS Code y conocer su estructura

### 10.1 Instalar VS Code

Descarga **Visual Studio Code** desde **https://code.visualstudio.com/** e instálalo (🪟 en Windows, marca la casilla **"Agregar a PATH"** durante la instalación).

### 10.2 Abrir el proyecto

1. Abre VS Code.
2. Menú **File → Open Folder…** (🍎 en Mac: **Archivo → Abrir…**).
3. Busca tu carpeta personal → `proyectos` → `todo-list-uvm` y haz clic en **Abrir / Seleccionar carpeta**.
4. Si pregunta *"Do you trust the authors?"*, haz clic en **Yes, I trust the authors**.

💡 VS Code tiene una terminal integrada: menú **Terminal → New Terminal**. En Windows, en la flechita ⌄ junto al **+** elige **Git Bash**.

### 10.3 ¿Qué hay en el proyecto?

```
todo-list-uvm/
├── index.html              ← La página base que abre el navegador
├── package.json            ← Lista de librerías y comandos del proyecto
├── Dockerfile              ← Receta para construir la "cajita" de Docker
├── compose.yaml            ← Cómo correr esa cajita (puerto 5173, etc.)
├── vite.config.js          ← Configuración de Vite (el servidor de desarrollo)
├── .env.example            ← Variables de configuración (título, versión…)
├── .github/
│   └── workflows/
│       └── deploy.yml      ← El robot que publica tu página (Parte 2)
└── src/                    ← 💛 Aquí vive el código de la app
    ├── main.jsx            ← Punto de entrada: arranca React
    ├── App.jsx             ← Componente principal
    ├── components/         ← Las piezas visuales, de chiquitas a grandes:
    │   ├── atoms/          ←   Botones, casillas, textos…
    │   ├── molecules/      ←   Combinaciones de átomos (un renglón de tarea…)
    │   ├── organisms/      ←   Secciones completas (barra lateral, encabezado…)
    │   ├── templates/      ←   El esqueleto de la página
    │   └── pages/          ←   Las pantallas: Inicio, Pendientes, Historial…
    ├── domain/             ← Las reglas de las tareas (y sus pruebas)
    ├── hooks/              ← Lógica reutilizable de React
    └── styles/             ← Colores, tipografías y estilos generales
```

Los componentes están organizados con **Atomic Design**: igual que en química, los **átomos** se juntan para formar **moléculas**, las moléculas forman **organismos**, y así hasta llegar a las **páginas**.

---

## 11. Tu primer cambio y tu primer commit

### 11.1 Hacer un cambio

1. Con el proyecto corriendo (`docker compose up`) y el navegador abierto en http://localhost:5173.
2. En VS Code abre el archivo `src/components/pages/HomePage.jsx`.
3. Busca esta línea:

   ```jsx
   title="Hola 👋"
   ```

4. Cámbiala por tu nombre, por ejemplo:

   ```jsx
   title="Hola, soy Ana 👋"
   ```

5. Guarda el archivo: 🍎 `Cmd + S` · 🪟 `Ctrl + S`.
6. Mira el navegador: **el cambio aparece solo**, sin recargar. ✨

> Si el cambio no aparece en unos segundos, recarga la página (🍎 `Cmd + R` · 🪟 `F5`).

### 11.2 ¿Qué es un commit?

Un **commit** es una **foto** del estado de tu código en un momento, con un mensaje que explica qué cambiaste. Tu historial de commits es como un álbum: puedes ver qué cambió, cuándo y quién lo hizo.

El ciclo siempre es el mismo:

```
 modificar archivos  →  git add  →  git commit  →  git push
   (tu compu)          (preparar)    (tomar foto)   (subir a GitHub)
```

### 11.3 Guardar tu cambio con Git

Abre una **terminal nueva** (la otra está ocupada con Docker) y entra al proyecto:

```bash
cd ~/proyectos/todo-list-uvm
```

**1. Ver qué cambió:**

```bash
git status
```

Verás `src/components/pages/HomePage.jsx` en **rojo**: Git detectó el cambio pero todavía no está preparado.

**2. Ver el cambio exacto (opcional):**

```bash
git diff
```

Las líneas con `-` (rojo) se borraron y las de `+` (verde) se agregaron. Presiona `q` para salir.

**3. Preparar el cambio** (meterlo a la "foto"):

```bash
git add .
```

El punto `.` significa "todos los archivos que cambiaron". Si vuelves a escribir `git status`, ahora el archivo sale en **verde**.

**4. Tomar la foto (commit)** con un mensaje que explique el cambio:

```bash
git commit -m "Cambiar el saludo de la página de inicio"
```

**5. Ver tu historial:**

```bash
git log --oneline
```

Tu commit aparece hasta arriba. Presiona `q` si no te deja escribir.

✅ **Funcionó si** `git status` dice `nothing to commit, working tree clean` y en `git log --oneline` aparece tu mensaje.

> Tu commit todavía está **solo en tu computadora**. En la Parte 2 lo subirás a GitHub con `git push` y se publicará automáticamente.

💡 **Tips de buenos mensajes de commit:** que expliquen *qué* hiciste en una frase corta. ✅ `"Cambiar color del botón principal"` · ❌ `"cambios"`, `"asdf"`, `"ya quedó"`.

---

# PARTE 2 — Publicar tu página en internet (CI/CD con GitHub Pages)

## 12. ¿Qué es CI/CD?

- **CI (Integración Continua):** cada vez que subes código, un robot lo **revisa automáticamente** (corre las pruebas y construye la app).
- **CD (Despliegue Continuo):** si todo salió bien, el robot lo **publica automáticamente** en internet.

En este proyecto ese robot ya está programado. Vive en el archivo `.github/workflows/deploy.yml` y usa **GitHub Actions**. Cada vez que hagas `git push` a la rama `main`, el robot:

1. 📥 Descarga tu código.
2. 📦 Instala las librerías.
3. 🧪 Corre las pruebas (`src/domain/tasks.test.js`). **Si fallan, no publica nada** (así no se rompe tu página).
4. 🏗️ Construye la versión final de la página.
5. 🚀 La publica en **GitHub Pages**, el hosting gratuito de GitHub.

```
 git push  ──►  GitHub Actions  ──►  pruebas ✅  ──►  build  ──►  GitHub Pages 🌐
```

Solo necesitas **activarlo una vez** (pasos 13 y 14).

---

## 13. Activar GitHub Pages

1. Entra a tu repositorio: `https://github.com/TU-USUARIO/todo-list-uvm`.
2. Haz clic en la pestaña **⚙️ Settings** (arriba a la derecha del repositorio).
3. En el menú de la izquierda, haz clic en **Pages**.
4. En **Build and deployment → Source**, selecciona **GitHub Actions**.

✅ **Funcionó si** el selector **Source** dice **GitHub Actions**. (No hay botón de guardar; se guarda solo.)

> ⚠️ Haz este paso **antes** del 15. Si no, el robot fallará porque GitHub Pages no está activado.

---

## 14. Activar GitHub Actions

Por seguridad, GitHub **apaga los robots** en los repositorios que vienen de un Fork. Hay que encenderlos:

1. En tu repositorio, haz clic en la pestaña **▶️ Actions**.
2. Verás un mensaje: *"Workflows aren't being run on this forked repository"*.
3. Haz clic en el botón verde **I understand my workflows, go ahead and enable them**.

✅ **Funcionó si** a la izquierda aparece un workflow llamado **Deploy to GitHub Pages**.

---

## 15. Publicar: commit y push a main

Ahora sí, sube el commit que hiciste en el paso 11:

```bash
git push origin main
```

Esto significa: "sube (*push*) mis commits a GitHub (*origin*) en la rama principal (*main*)".

✅ **Funcionó si** ves algo como `main -> main` al final.

### Ver al robot trabajando

1. En GitHub, ve a la pestaña **▶️ Actions**.
2. Verás tu commit con un círculo 🟡 amarillo (trabajando). Haz clic para ver cada paso en vivo.
3. Tarda 1–2 minutos. Cuando termine:
   - ✅ **Verde:** ¡tu página está publicada!
   - ❌ **Rojo:** algo falló. Haz clic en el paso con la ❌ para leer el error y revisa [Problemas comunes](#-problemas-comunes).

> 💡 También puedes correr el robot sin hacer cambios: en **Actions → Deploy to GitHub Pages → Run workflow → Run workflow**.

---

## 16. Ver tu página y compartir el link

Tu página queda publicada en:

```
https://TU-USUARIO.github.io/todo-list-uvm/
```

También lo encuentras en **Settings → Pages** (arriba dice *"Your site is live at…"*) o dentro del run de Actions, en el paso **deploy**.

🎉 **¡Felicidades!** Ese link funciona en cualquier computadora o celular del mundo. Compártelo con tus compañeros, tu familia o en tu LinkedIn.

### El ciclo de ahora en adelante

Cada vez que quieras actualizar tu página publicada:

```bash
# 1. Modifica archivos en VS Code y revisa en http://localhost:5173
# 2. Guarda la foto y súbela:
git add .
git commit -m "Describe aquí tu cambio"
git push origin main
# 3. Espera 1–2 minutos y recarga tu link de GitHub Pages
```

> Si tu página publicada no muestra el cambio, espera un minuto y recarga ignorando la caché: 🍎 `Cmd + Shift + R` · 🪟 `Ctrl + F5`.

---

## 🆘 Problemas comunes

| Problema | Solución |
|---|---|
| `git: command not found` | Git no está instalado. Repite el [paso 2](#2-instalar-git). En Windows, asegúrate de estar en **Git Bash**. |
| `Permission denied (publickey)` | GitHub no reconoce tu llave. Repite el [paso 5](#5-crear-y-agregar-tu-llave-ssh) y verifica con `ssh -T git@github.com`. |
| `Repository not found` al clonar | Revisa que la dirección tenga **tu** usuario y que hayas hecho el Fork ([paso 6](#6-hacer-tu-copia-del-proyecto-fork)). |
| `fatal: not a git repository` | No estás dentro de la carpeta del proyecto. Escribe `cd ~/proyectos/todo-list-uvm`. |
| `Cannot connect to the Docker daemon` / `docker: command not found` | Docker Desktop no está abierto. Ábrelo y espera a que la ballena 🐳 deje de moverse. |
| `port is already allocated` / puerto 5173 ocupado | Ya tienes el proyecto corriendo en otra terminal. Ciérralo con `Ctrl + C` o escribe `docker compose down`. |
| El navegador dice "No se puede acceder a este sitio" en localhost | Revisa que la terminal de Docker siga corriendo y diga `ready`. |
| Cambié un archivo y no se ve en el navegador | ¿Guardaste el archivo? Recarga la página. Si sigue igual, detén con `Ctrl + C` y vuelve a correr `docker compose up`. |
| Cambié `package.json` (agregué una librería) | Reconstruye la cajita: `docker compose up --build`. |
| `git push` dice `rejected` / `fetch first` | Hay cambios en GitHub que no tienes. Escribe `git pull origin main` y luego `git push origin main`. |
| `git push` dice `Permission denied to ...` o menciona `andresgarcia29` | Clonaste el repo del profesor en vez de tu Fork. Revisa con `git remote -v`; debe decir **tu** usuario. |
| La terminal muestra una pantalla rara con `~` o `:` y no deja escribir | Estás en un visor de texto. Presiona `q`. Si es el editor Vim (después de `git commit` sin `-m`), escribe `:wq` y Enter. |
| En Actions el paso **Get Pages site failed** / `configure-pages` en rojo | No activaste GitHub Pages. Haz el [paso 13](#13-activar-github-pages) y luego **Re-run all jobs**. |
| En Actions falla el paso `node --test` | Tu cambio rompió una prueba. Lee el error, corrígelo, y haz commit + push otra vez. |
| La página publicada sale en blanco | Abre el link **con** `/todo-list-uvm/` al final y recarga con `Ctrl + F5` / `Cmd + Shift + R`. |

---

## 📖 Glosario

| Palabra | Qué significa |
|---|---|
| **Terminal** | Ventana para dar órdenes escribiendo. |
| **Git** | Programa que guarda el historial de cambios de tu código. |
| **GitHub** | Página web donde se guardan repositorios de Git en internet. |
| **Repositorio (repo)** | Carpeta de un proyecto con todo su historial de Git. |
| **Fork** | Tu copia personal, en tu cuenta de GitHub, del repositorio de otra persona. |
| **Clone** | Descargar un repositorio de GitHub a tu computadora. |
| **Commit** | Una "foto" de tus cambios con un mensaje que los describe. |
| **Push** | Subir tus commits de tu computadora a GitHub. |
| **Pull** | Bajar los commits de GitHub a tu computadora. |
| **Rama (branch)** | Una línea de trabajo. La principal se llama `main`. |
| **origin** | El nombre corto de tu repositorio en GitHub. |
| **Llave SSH** | Par de llaves (pública y privada) para que GitHub sepa que eres tú. |
| **Docker** | Programa que corre aplicaciones en "cajitas" (contenedores) iguales en todas las computadoras. |
| **localhost** | "Mi propia computadora". |
| **CI/CD** | Robots que revisan y publican tu código automáticamente. |
| **GitHub Actions** | El servicio de GitHub que corre esos robots. |
| **GitHub Pages** | Hosting gratuito de GitHub para páginas web. |

---

## 🧾 Resumen de comandos

```bash
# --- Terminal ---
pwd                       # ¿Dónde estoy?
ls                        # ¿Qué hay aquí?
cd carpeta                # Entrar a una carpeta
cd ..                     # Subir una carpeta

# --- Configuración (una sola vez) ---
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
ssh-keygen -t ed25519 -C "tu-correo@ejemplo.com"
ssh -T git@github.com

# --- Descargar tu proyecto (una sola vez) ---
git clone git@github.com:TU-USUARIO/todo-list-uvm.git
cd todo-list-uvm

# --- Correr el proyecto ---
docker compose up --build # Primera vez o si cambió package.json
docker compose up         # Las demás veces
# Ctrl + C                # Detener

# --- Guardar y publicar cambios ---
git status                # ¿Qué cambió?
git add .                 # Preparar todos los cambios
git commit -m "Mensaje"   # Tomar la foto
git push origin main      # Subir a GitHub (y publicar)
git log --oneline         # Ver historial
```

---

<details>
<summary>🛠️ Plan B: correr el proyecto sin Docker</summary>

Si tu computadora no soporta Docker (por ejemplo, es muy vieja o tiene poca memoria), puedes correr el proyecto directamente con Node.js:

1. Instala **Node.js 22 (LTS)** desde **https://nodejs.org/**.
2. En la carpeta del proyecto, copia la configuración y corre:

   ```bash
   cp .env.example .env
   npm install
   npm run dev
   ```

3. Abre **http://localhost:5173**.

</details>
