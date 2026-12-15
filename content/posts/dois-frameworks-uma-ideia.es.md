---
title: "Dos frameworks, una idea: Trails y Rush"
date: "2026-12-12"
leitura: 6
tags: [python, rust, sitios estáticos, diseño de software]
summary: "Escribí el mismo framework dos veces, en Python y en Rust. Lo que cambió fue el lenguaje. Lo que quedó igual fue la idea de que un sitio no necesita configuración para existir."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Todo proyecto personal empieza con una molestia. La mía era ver gente instalando
cuatro herramientas, dos archivos de configuración y una carpeta de plugins para
publicar una página con tres párrafos.

Así que escribí dos frameworks. No porque el mundo necesitara dos más, sino
porque yo necesitaba entender qué queda cuando sacas todo. El resultado son
**Trails**, en Python, y **Rush**, en Rust: mismo diseño, lenguajes distintos,
cero dependencia entre ellos.

## La regla que vale para los dos

Un sitio es una carpeta con convenciones:

```
config/routes.toml     rutas, título, base_url
app/controllers/       un archivo por ruta: qué vista, qué dato
app/models/            definición de colección
app/views/             layout, partials, páginas
content/               Markdown con front matter
public/                assets copiados tal cual
dist/                  salida del build
```

`init` escribe eso. `serve` lo muestra. `build` lo exporta. Tres comandos y un
árbol de directorios. Si usaste Rails, reconoces el olor: el nombre del archivo
es la configuración.

## Lo que un generador estático tiene que resolver

No es generar HTML; eso lo hace cualquier bucle. Lo difícil es lo que se rompe
cuando el sitio sale de `localhost`:

1. **Subruta.** `usuario.github.io/repo/` no es `/`. Todo enlace, CSS e imagen
   necesita un prefijo. Escribirlo a mano en cada plantilla es la fuente número
   uno de sitios rotos tras el deploy.
2. **Paridad entre preview y build.** Si el servidor local resuelve una ruta y el
   build genera otra, pruebas una cosa y publicas otra.
3. **URL limpia.** `/posts/hello` tiene que funcionar sin `.html` y sin servidor
   astuto. La solución es aburrida: `dist/posts/hello/index.html`.
4. **Página de error.** Un sitio estático no tiene ruta comodín. Sin `404.html`
   en la raíz, el visitante ve la pantalla genérica del proveedor.

Los dos frameworks resuelven los cuatro igual. Un `url()` aplica el `base_url`.
`serve` y `build` usan el mismo renderizador. Cada ruta se vuelve una carpeta con
`index.html`. Y `build` siempre escribe `404.html`.

## Lo que es diferente

Solo el lenguaje, y lo que obliga.

En Python, `trails` es un paquete pequeño: `jinja2`, `markdown`, `pyyaml`. El
servidor es `http.server` de la biblioteca estándar. Instalar es `pip install -e .`.

En Rust, `rush` es un solo binario: `minijinja`, `pulldown-cmark`, `tiny_http`,
`toml`, `serde`. Instalar es `cargo install --path .`. No hay runtime que llevar.

El resto es copia conceptual: mismos campos de controlador, mismo formato de
modelo, mismos avisos de build. Fue a propósito. Quien aprende uno lee el otro.

## Lo que aprendí escribiendo dos veces

**Duplicar a veces es la decisión correcta.** Imaginé un núcleo compartido y se
volvió una capa de compatibilidad que ninguno de los dos lenguajes quería. Cada
framework quedó autónomo, con su scaffold y sus pruebas.

**Un aviso vale más que un error.** Una ruta marcada `dynamic_only` no puede ser
un archivo. En vez de fallar el build, el framework avisa que el host estático
responderá con el 404. Fallar todo por una página de búsqueda es hostil.

**El `base_url` es el problema que más aparece y el que menos se documenta.**
Tanto que tiene su propio post en este blog.

## Lo que quedó fuera

A propósito: paginación, etiquetas automáticas, RSS, borradores, búsqueda. Todo
eso es posible con un modelo y una vista. Nada de eso hace falta para publicar.
Un generador que intenta hacer todo se vuelve un CMS, y un CMS necesita base de
datos, panel y mantenimiento.

El blog que lees corre en Trails, con 21 posts, un catálogo de proyectos y dos
colecciones de Markdown, en seis idiomas. El build entero tarda menos de un
segundo. Si el objetivo es publicar texto, eso basta.
