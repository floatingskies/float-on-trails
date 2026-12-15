---
title: "Pages sin enlaces rotos: el problema del base_url"
date: "2026-11-20"
leitura: 5
tags: [deploy, github pages, gitlab pages, web]
summary: "El sitio funciona en local, se rompe al publicar y nadie sabe por qué. Casi siempre es el mismo detalle: el sitio no vive en la raíz."
---

Hay un error que aparece en casi todo sitio estático en su primer despliegue:

> "Funciona en local. En GitHub Pages, el CSS desaparece."

No es caché, ni Jekyll, ni el navegador. Es la ruta.

## Dónde vive el sitio de verdad

| Dónde | URL pública | Ruta base |
| --- | --- | --- |
| Vista previa local | `http://127.0.0.1:4000/` | `/` |
| GitHub, proyecto | `https://usuario.github.io/repo/` | `/repo` |
| GitLab, proyecto | `https://usuario.gitlab.io/repo/` | `/repo` |
| GitHub, sitio de usuario | `https://usuario.github.io/` | `/` |
| Dominio propio | `https://misitio.com/` | `/` |

Si el HTML dice `href="/assets/style.css"`, el navegador pide
`https://usuario.github.io/assets/style.css`. El archivo está en
`https://usuario.github.io/repo/assets/style.css`. Error 404: la página abre sin
estilo y todos los enlaces llevan al lugar equivocado.

## La corrección equivocada

La tentación es escribir el prefijo a mano:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Eso funciona hasta el primer día en que corres el sitio en local, cambias el
nombre del repositorio o pasas a un dominio propio. Entonces editas veinte
archivos y te equivocas en tres.

## La corrección correcta

Una función y un ajuste:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">Sobre</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

La plantilla no sabe dónde vive el sitio, y no necesita saberlo. `url()` pone el
prefijo. En mis generadores sigue cuatro reglas:

- El prefijo siempre empieza con barra y nunca termina con una: `repo/` y `repo`
  se vuelven `/repo`.
- Los enlaces externos (`https://`, `mailto:`, `#ancla`) pasan sin cambio.
- `?query` y `#hash` sobreviven.
- Las barras repetidas se reducen a una.

## En CI, sin editar archivos

Un repositorio de proyecto y un sitio de usuario corren el mismo código. Por eso
el `base_url` tiene que salir del entorno:

```bash
# GitHub Actions
REPO="${GITHUB_REPOSITORY#*/}"
OWNER="${GITHUB_REPOSITORY%/*}"
if [ "$REPO" = "${OWNER}.github.io" ]; then BASE="/"; else BASE="/$REPO"; fi
build --base-url "$BASE"
```

```bash
# GitLab CI
if [ "$CI_PROJECT_NAME" = "${CI_PROJECT_ROOT_NAMESPACE}.gitlab.io" ]; then
  BASE="/"
else
  BASE="/$CI_PROJECT_NAME"
fi
build --base-url "$BASE"
```

Así un solo workflow sirve para todos los repositorios, y nadie olvida cambiar
el prefijo.

## La vista previa también tiene que imitarlo

Si el build usa `/repo`, el servidor local tiene que hacer lo mismo:

```bash
trails serve --base-url /repo
```

El servidor manda `/` a `/repo/` y resuelve `/repo/sobre` como `/sobre`. También
acepta `/sobre` a secas, porque un enlace viejo en tus notas no debería romperse.
Y el prefijo solo coincide por segmento completo: `/repo-viejo` no es `/repo`.

## Lista antes de publicar

1. El `base_url` es el correcto para el destino.
2. Todo `href` y `src` interno pasa por `url()`.
3. El build se abrió desde un servidor, no desde `file://`.
4. Una ruta inexistente muestra tu `404.html`.
5. Una página de colección (`/posts/algo`) abre sin `.html`.
6. El CSS y las imágenes cargan con el prefijo.

Seis puntos, cinco minutos. Es lo que evita la pregunta "¿por qué el sitio está
sin estilo?".
