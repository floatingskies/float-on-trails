---
title: "Mangoamp, Float Suite y el primer PR de otra persona"
date: "2026-12-14"
leitura: 6
tags: [go, web, terminal, herramientas]
summary: "La radio del terminal ganó temas, 44 estaciones y un sitio web. Float Suite ganó perfiles de espacio de trabajo y MangoLoops. Y llegó el primer pull request de otra persona."
---

Diciembre fue un mes de atar cabos. Terminé funciones que estaban a medias,
publiqué el sitio de Mangoamp y traduje el blog entero. Pero la parte que más
me marcó no la escribí yo: fue el primer pull request de otra persona en uno de
mis proyectos.

## El PR que no era mío

[narayanls](https://github.com/narayanls) abrió el
[PR #1](https://github.com/floatingskies/mangoamp/pull/1) en Mangoamp. No era un
arreglo de una coma. Era un sistema de temas completo.

Lo que ella entregó:

- **Siete temas listos:** `mango`, `wallpaper`, `terminal`, `catppuccin`,
  `gruvbox`, `nord` y `tokyo-night`. Cada uno con una mitad clara y una oscura.
- **Temas propios en JSON**, en `~/.config/mangoamp/themes/`. Un tema extiende a
  otro y cambia solo los colores que nombra.
- **El tema `wallpaper`**, que toma la paleta del fondo de pantalla con k-means
  en CIE Lab y se repinta cuando la imagen cambia.
- **Detección del fondo de pantalla** en Omarchy, swww, hyprpaper, pywal,
  wallust, GNOME, Cinnamon, Budgie, KDE, XFCE, feh, nitrogen, macOS y Windows.
- **Validación:** un color equivocado y un rol desconocido se rechazan con un
  mensaje claro. Un archivo roto se ignora, y los otros temas siguen cargando.

Y además: ninguna dependencia nueva, `go.mod` intacto, README actualizado y
`--doctor` mostrando el tema activo. Lo leí, lo ejecuté y lo uní el mismo día.

## Lo que aprendí al revisar el PR de otra persona

**Un PR bueno se explica solo.** El texto del PR decía qué cambió, por qué y
dónde estaba el límite. La revisión se volvió una prueba, no arqueología.

**La documentación es parte del código.** Como el formato del tema estaba
escrito en el README, no tuve que preguntar nada sobre el JSON.

**El diseño resistió.** Mangoamp ya separaba el estado de la pantalla del audio.
El tema entró como una capa más, sin tocar el reproductor. Si una función
grande entra sin romper el resto, el diseño estaba bien.

**Un error visible es mejor que uno silencioso.** Un tema con un color inválido
se ignora y se informa. El programa no queda medio bonito y callado.

El nombre de ella está en la lista de contribuidores, y el tema por defecto
sigue siendo el mismo. Fue la mejor parte del mes: ver que otra persona pudo
usar el programa y cambiarlo sin hablar conmigo.

## Mangoamp: 44 estaciones y un sitio web

La radio creció. Entraron **30 estaciones de SomaFM**, así que la lista pasó de
14 a **44 canales**. Hay rock, folk, metal, jazz, soul, reggae, bossa nova,
vaporwave y las salas de ambient de la madrugada.

Cada estación ganó su propio color, para que la lista siga legible con
cualquier tema.

```sh
mangoamp folk-forward
mangoamp --list
```

La lista de reproducción ahora vive en el disco: las últimas 80 canciones de
cada estación van a `playlist.json`. Cerrar el programa ya no borra lo que
sonó.

Y Mangoamp ganó un sitio: <https://floatingskies.github.io/mangoamp>. Está
hecho con **Rust on Rush**, el mismo framework de este blog. La CI clona
Trails & Rush y compila el `rush` antes del build, así que el sitio usa la
versión del día, no un paquete viejo.

El release también cambió. Una etiqueta publica la versión estable. Un push a
`main` y una corrida del sábado publican una vista previa. Son seis paquetes,
con sumas de verificación que el instalador comprueba. La versión actual es la
v0.3.1.

## Float Suite: perfiles de espacio de trabajo y MangoLoops

Float Suite ganó **perfiles de espacio de trabajo**. Eliges el programa que ya
conoces, y la interfaz cambia:

| App | Perfiles |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

El perfil cambia paneles, atajos y densidad. No cambia el documento. Esta
semana los perfiles también empezaron a seguir el tema y a tener un diseño real,
en vez de solo esconder botones.

**MangoLoops** es la app nueva, y la quinta de la suite: un estudio de ritmos
con secuenciador de pasos, piano roll, lista de reproducción y mezclador.
Exporta WAV y guarda el proyecto en tu aparato. La inspiración es FL Studio,
incluso en lo oscuro de la pantalla.

También arreglé Thesis: notas al pie en la exportación, alineación de salto de
página, comillas que escapaban mal y el cursor que se quedaba atascado después
de salir de una cita.

Todo sigue sin cuenta, sin nube y sin servidor. El precio es que la copia de
seguridad es tuya. La ganancia es que nadie tiene que confiar en mí para
guardar un texto.

## El resto de diciembre

En **Trails & Rush**, los dos ports volvieron a ser iguales: rutas por idioma,
archivos de traducción, feeds, paginación, páginas de etiquetas, build
incremental y recarga en vivo. Cada entrada ahora puede tener un archivo por
idioma, y el build usa el original cuando falta la traducción.

Eso es lo que dejó existir este blog en seis idiomas, con 17 posts en cada uno.
También escribí las cuatro TUIs de Arch y Hyprland —packages, services,
keybinds y snapshots— y mejoré las reglas de bloqueo de Quiet.

Todavía tengo PRs de dependencias abiertos en Float Suite, de Dependabot. No
los uní todavía, y no voy a fingir que sí.

## Lo que me llevo

Un proyecto pequeño se prueba cuando otra persona puede cambiarlo. El PR de
narayanls fue la prueba más honesta que Mangoamp tuvo hasta hoy.

Si usas alguno de estos programas y echas algo en falta, abre un issue. Di el
sistema y qué pasó. Si sabes tocar el código, manda el PR. Lo peor que puede
pasar es que pida un cambio, y eso es una conversación, no una puerta cerrada.

Gracias, narayanls.
