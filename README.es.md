<div align="center">

<img src="brand/vocript-icon.svg" alt="VoCript" height="88">

# VoCript

**Dicta y se escribe.**

Convierte tu **voz** y el **audio de tu PC** en texto, al instante y 100 % offline.

<a href="https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-Setup.exe"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/download-windows-dark.es.svg"><img src=".github/readme/download-windows-light.es.svg" alt="Descargar VoCript para Windows"></picture></a>
<a href="https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-x86_64.AppImage"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/download-linux-dark.es.svg"><img src=".github/readme/download-linux-light.es.svg" alt="Descargar VoCript para Linux"></picture></a>
<a href="https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-arm64.dmg"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/download-mac-dark.es.svg"><img src=".github/readme/download-mac-light.es.svg" alt="Descargar VoCript para macOS"></picture></a>
<a href="https://apps.microsoft.com/detail/9P247C96LC72"><img src="https://get.microsoft.com/images/es%20dark.svg" alt="Consigue VoCript en la Microsoft Store" height="52"></a>

[Licencia MIT](LICENSE) · [100 % local y privado](SECURITY.md) · Windows, Linux y macOS

[Web](https://vocript.app) · [Página de Releases](https://github.com/Mun1to/VoCript/releases/latest) · [English](README.md)

</div>

https://github.com/user-attachments/assets/b98eb03e-de11-45ea-8825-645253d8ad12

## Cómo funciona

<p align="center"><picture>
<source media="(prefers-color-scheme: dark) and (max-width: 600px)" srcset=".github/readme/how-it-works-dark-narrow.es.svg">
<source media="(max-width: 600px)" srcset=".github/readme/how-it-works-light-narrow.es.svg">
<source media="(prefers-color-scheme: dark)" srcset=".github/readme/how-it-works-dark.es.svg">
<img src=".github/readme/how-it-works-light.es.svg" alt="Abre VoCript: Abre VoCript (se queda en la bandeja del sistema, junto al reloj). Elige y descarga un modelo de transcripción: La primera vez, elige y descarga un modelo de transcripción. Un tour te enseña lo básico. Para dictar: coloca el cursor donde quieras escribir, pulsa el atajo de dictado, habla y suéltalo. Para el audio del PC: pulsa el atajo de audio del sistema y VoCript transcribe lo que esté sonando.">
</picture></p>

**Nuevo: ya disponible para Mac**, firmada y notarizada por Apple.

## Qué hace

VoCript escucha tu **voz** (o el **audio que suena en tu PC**) y lo convierte en texto **justo donde tienes el cursor**, en cualquier aplicación. Todo el reconocimiento ocurre **en tu equipo**: ni cuentas, ni nube, ni esperas.

|  |  |
|---|---|
| **Dictado por voz** | pulsa un atajo, habla, y el texto se escribe solo en la app que estés usando. |
| **Audio del sistema** | transcribe lo que suena en el PC (un vídeo, una llamada, una reunión) o una app concreta, y opcionalmente añade de dónde viene. |
| **Transcripción en vivo** | el texto aparece palabra a palabra en una cápsula flotante mientras hablas o reproduces audio. |
| **Archivos a texto o subtítulos** | arrastra un audio o vídeo y obtén texto plano o subtítulos `.srt`. |
| **Precisión a tu medida** | un **diccionario personal** de reemplazos exactos y **palabras personalizadas** que corrigen nombres o jerga por su sonido (con importar/exportar CSV). |
| **Perfiles profesionales** | *Normal*, *Programación* (dicta símbolos: «arroba» > `@`, «punto y coma» > `;`) o *Personalizado* con tus propios comandos. |
| **Multi-idioma** | interfaz en 20 idiomas y transcripción en decenas, con **cambio rápido de idioma** (app y modelo a la vez). Optimizado para español (acentos y puntuación). |
| **Historial** | guarda tus transcripciones y vuelve a escuchar el audio original cuando quieras. |
| **A tu gusto** | tema claro, oscuro o **automático según tu sistema**. La primera vez detecta el **idioma y el tema de tu equipo** y te enseña lo básico con un breve tour. |
| **100 % local** | sin telemetría, con actualizaciones automáticas y firmadas. |

## Windows

**Desde la Microsoft Store**, que es lo más fácil y de lo único que Windows no
avisa: **[consigue VoCript](https://apps.microsoft.com/detail/9P247C96LC72)**. Se instala de un clic y la Store se encarga de
mantenerlo al día.

**O coge el instalador directamente de aquí:**

1. Pulsa el botón **Descargar** de arriba, o este enlace directo: **[descargar VoCript](https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-Setup.exe)**. Se baja el instalador al instante.
2. Abre el archivo descargado (`VoCript-Setup.exe`).
3. Sigue los pasos. ¡Listo!

> Con este Windows puede mostrar un aviso de "editor desconocido" (la app aún no
> está firmada con un certificado de pago). Pulsa **Más información > Ejecutar de
> todas formas**, o coge la versión de la Store, que no lo muestra nunca.

<details>
<summary><b>Linux</b></summary>

Descarga **[VoCript-x86_64.AppImage](https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-x86_64.AppImage)**, dale permisos de ejecución y ábrelo. No hay que instalar nada:

```bash
chmod +x VoCript-x86_64.AppImage
./VoCript-x86_64.AppImage
```

También hay paquetes nativos: un `.deb` para Debian y Ubuntu en la
[página de Releases](https://github.com/Mun1to/VoCript/releases/latest)
(`sudo apt install ./VoCript_*.deb`), y un
**[.rpm](https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-x86_64.rpm)**
para Fedora (`sudo dnf install ./VoCript-x86_64.rpm`).

En Fedora, elige el `.rpm`: usa el WebKit que ya tiene tu sistema en vez de
traer el suyo, que es donde el AppImage se complica ahí.

> **Necesita una distribución razonablemente actual**: glibc 2.39 o superior
> (Ubuntu 24.04+, Debian 13, Fedora 40+, Arch). Los motores de reconocimiento
> vienen como binarios precompilados que lo exigen. **Ubuntu 22.04 y Debian 12
> se quedan fuera**: ahí VoCript no arranca. Comprobado en un contenedor limpio
> por cada una de estas distribuciones, ver [tools/linux-compat](tools/linux-compat).

> Dos cosas funcionan distinto en Linux: la **captura del audio del sistema es
> solo de Windows** por ahora (dictar con el micrófono funciona igual), y en
> **Wayland** los atajos globales y el pegado automático están limitados; con
> X11 va todo más fino.

</details>

<details>
<summary><b>macOS</b></summary>

[Descarga el .dmg](https://github.com/Mun1to/VoCript/releases/latest/download/VoCript-arm64.dmg),
ábrelo y arrastra VoCript a Aplicaciones. Está firmado con un Developer ID de
Apple y notarizado por Apple, así que se abre como cualquier otra app.

¿Prefieres el Terminal? Esto hace lo mismo:

```bash
curl -fsSL https://raw.githubusercontent.com/Mun1to/VoCript/main/tools/install-macos.sh | sh
```

> **Solo Apple Silicon** (M1 en adelante). Los Mac con Intel no están soportados.

> Dos cosas funcionan distinto en macOS: la **captura del audio del sistema es
> solo de Windows** por ahora (dictar con el micrófono funciona igual), y macOS
> te pedirá permiso de **Accesibilidad**; sin él la app no puede escribir en
> otros programas.

<details>
<summary>¿Vienes de la 3.7.10 o anterior? Da el permiso de Accesibilidad una última vez</summary>

Hasta la 3.7.10, VoCript no estaba firmado con un Developer ID de Apple, así que
macOS ataba el permiso de **Accesibilidad** a la huella exacta de cada versión y
lo dejaba de respetar sin decir nada después de cada actualización. Desde la
3.7.11 la app lleva una firma Developer ID, y macOS conserva el permiso de una
actualización a la siguiente, como explica Apple en
[TN3127](https://developer.apple.com/documentation/technotes/tn3127-inside-code-signing-requirements).

El salto a la primera versión firmada sigue pareciéndole a macOS una app nueva,
una sola vez. Si después de esa actualización el dictado graba y luego no escribe:

1. Cierra VoCript del todo (**Cmd+Q**, y comprueba que no queda en la barra de menús).
2. Abre **Ajustes del Sistema > Privacidad y seguridad > Accesibilidad**.
3. Selecciona **VoCript** en la lista y pulsa el botón **-** de debajo para
   quitar la entrada.
4. Vuelve a abrir VoCript y concede el permiso cuando te lo pida.

Si sigue diciendo *Esperando*, ejecuta esto en el Terminal y abre VoCript otra vez:

```bash
tccutil reset Accessibility com.vocript.app
```

</details>

> **El soporte de macOS es joven.** Ya se ha instalado y usado en un Mac de
> verdad, pero en muchas menos máquinas que Windows, así que si algo se comporta
> raro, [abre una incidencia](https://github.com/Mun1to/VoCript/issues/new).

> ¿Prefieres ver todas las versiones y archivos? Están en la [página de Releases](https://github.com/Mun1to/VoCript/releases/latest).

</details>

<details>
<summary><b>Actualizaciones automáticas</b></summary>

VoCript se actualiza **solo**: al abrirlo comprueba si hay una versión nueva y,
si la hay, te la instala con un clic. No tienes que volver a descargar nada a
mano.

</details>

## Cómo se usa

El texto aparece donde tenías el cursor. Cambia modos y atajos desde el **header** o en **Ajustes > General**.

## Privacidad

VoCript funciona **100 % en local**. No hay cuentas, ni nube, ni telemetría: tu
voz y tus transcripciones **no salen de tu ordenador**. El post-procesado con IA
en la nube es opcional y está desactivado por defecto.

> **Revisado en seguridad.** VoCript ha pasado una revisión de seguridad
> _sin vulnerabilidades críticas_: reconocimiento 100 % local, sin inyección de
> comandos, actualizaciones firmadas (minisign) y webview restringido (CSP).
> Lee el [modelo de seguridad completo](SECURITY.md).

## No te fíes, compruébalo

No hace falta que te fíes. Abre [AI-AUDIT.md](AI-AUDIT.md), pega ese texto en tu IA y te dirá en tu idioma qué hace este programa de verdad: qué envía por internet, qué toca en tu ordenador y qué ejecuta al instalarse.

<details>
<summary><b>Para desarrolladores</b></summary>

VoCript está hecho con **Tauri 2** (Rust + React/TypeScript) y **Whisper.cpp**
con aceleración por GPU (Vulkan). El código fuente está en
[`vocript-src/`](vocript-src/).

```bash
cd vocript-src
bun install
bun run tauri dev      # desarrollo (hot-reload)
bun run tauri build    # instalador de producción
```

</details>

## Licencia y créditos

VoCript es software libre bajo licencia [MIT](LICENSE).

Esa licencia cubre el código, no el nombre: **VoCript**, su logo y su identidad
visual son marcas de Munir Torres. Los forks son bienvenidos con un nombre propio.

Copyright (c) 2025-2026 Munir Torres, por todo lo que añade VoCript.
Copyright (c) 2025 [CJ Pais](https://github.com/cjpais), por
[Handy](https://github.com/cjpais/Handy), el proyecto del que se hizo este fork
y que también es MIT. Gracias por el excelente trabajo base.

¿Encuentras un fallo de seguridad? Consulta la [política de seguridad](SECURITY.md).

<details>
<summary><b>Créditos</b></summary>

|  |  |
|---|---|
| [**Handy**](https://github.com/cjpais/Handy) | el proyecto del que se hizo este fork y que también es MIT. Gracias por el excelente trabajo base. |
| [**Whisper.cpp**](https://github.com/ggerganov/whisper.cpp) | El motor de transcripción es [Whisper.cpp](https://github.com/ggerganov/whisper.cpp), de Georgi Gerganov. |

</details>

<br>

<p align="center">Hecho por <a href="https://munito.dev"><b>Munir Torres</b></a>. También suyo: <a href="https://adeorq.com">Adeorq</a> · <a href="https://winshotx.com">winshotx</a> · <a href="https://github.com/Mun1to/Expoal">Expoal</a> · <a href="https://github.com/Mun1to/hotkeyconfig">hotkeyconfig</a> · <a href="https://github.com/Mun1to/froede">froede</a></p>
