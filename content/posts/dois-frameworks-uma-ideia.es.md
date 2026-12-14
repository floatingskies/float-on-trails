---
title: "Dos frameworks, una idea: Trails y Rush"
date: "2026-12-12"
leitura: 7
tags: [python, rust, sitios estáticos, diseño de software]
summary: "Escribí el mismo framework dos veces, en Python y en Rust. Cambió el lenguaje. Quedó igual la idea de que un sitio no necesita configuración para existir."
logos: ["/assets/python-on-trails.png", "/assets/rust-on-rush.png"]
---

Todo proyecto personal empieza con una irritación. La mía era ver gente
instalando cuatro herramientas, dos archivos de configuración y una carpeta de
plugins para publicar una página con tres párrafos.

Entonces escribí dos frameworks. No porque el mundo necesitara dos más, sino
porque necesitaba entender qué queda cuando quitas todo. El resultado son
**Trails**, en Python, y **Rush**, en Rust. Mismo diseño, lenguajes diferentes,
cero dependencia entre ellos.

## La regla que vale para los dos

Un sitio es una carpeta con convenciones:

```
config/routes.toml     rutas, título, base_url
app/controllers/       un archivo por ruta: qué vista, qué dato
app/models/            definición de colección
app/views/             layout, parciales, páginas
content/               Markdown con front matter
public/                assets copiados como están
dist/                  salida del build
```

`init` escribe eso. `serve` lo muestra. `build` lo exporta. Tres comandos y un
árbol de directorios. Si ya usaste Rails, reconoces el olor: el nombre del
archivo es la configuración.

## Qué tiene que resolver un generador estático

No es generar HTML. Eso lo hace cualquier bucle. Lo difícil es lo que se rompe
cuando el sitio sale de `localhost`:

1. **Subcamino.** `usuario.github.io/repo/` no es `/`. Todo link, CSS e imagen
   necesita un prefijo. Escribir eso a mano en cada template es la fuente número
   uno de sitios rotos después del deploy.
2. **Paridad entre vista previa y build.** Si el servidor local resuelve una ruta
   y el build genera otra, pruebas una cosa y publicas otra.
3. **URL limpia.** `/posts/hello` tiene que funcionar sin `.html` y sin servidor
   astuto. La solución es aburrida: `dist/posts/hello/index.html`.
4. **Página de error.** Un sitio estático no tiene ruta comodín. Sin `404.html` en
   la raíz, el visitante ve la pantalla genérica del proveedor.

Los dos frameworks resuelven los cuatro del mismo modo. Un `url()` aplica el
`base_url`. El `serve` y el `build` usan el mismo renderizador. Cada ruta se
vuelve una carpeta con `index.html`. Y el `build` siempre escribe `404.html`.

## Qué es diferente

Solo el lenguaje, y lo que obliga.

En Python, `trails` es un paquete pequeño: `jinja2`, `markdown`, `pyyaml`. El
servidor es el `http.server` de la biblioteca estándar. Instalar es
`pip install -e .`.

En Rust, `rush` es un binario único: `minijinja`, `pulldown-cmark`, `tiny_http`,
`toml`, `serde`. Instalar es `cargo install --path .`. No hay runtime que llevar.

El resto es copia conceptual: mismos campos de controlador, mismo formato de
modelo, mismos avisos de build. Fue a propósito. Quien aprende uno lee el otro.

## Lo que aprendí escribiendo dos veces

**Primero:** duplicar es la decisión correcta a veces. Intenté imaginar un núcleo
compartido y se volvió una capa de compatibilidad que ninguno de los dos lenguajes
quería. Cada framework quedó autónomo, con su scaffold y sus pruebas.

**Segundo:** un aviso vale más que un error. Una ruta marcada como `dynamic_only`
no puede volverse archivo. En vez de fallar el build, el framework avisa que el
host estático va a responder con el 404. Fallar todo por una página de búsqueda
es hostil.

**Tercero:** el `base_url` es el problema que más aparece y el que menos se
documenta. Tiene un post solo para él en este blog.

## Lo que quedó fuera

A propósito: paginación, tags automáticos, RSS, borrador, búsqueda. Todo eso es
posible con un modelo y una vista. Nada de eso es necesario para publicar. Un
generador que intenta hacer todo se vuelve un CMS, y un CMS necesita base de
datos, panel y mantenimiento.

El blog que estás leyendo corre en Trails, con siete posts, un catálogo de
proyectos y dos colecciones de Markdown. El build entero tarda menos de un
segundo.

Si el objetivo es publicar texto, eso basta.
