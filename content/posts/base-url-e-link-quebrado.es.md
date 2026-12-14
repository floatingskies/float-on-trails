---
title: "Pages sin link roto: el problema del base_url"
date: "2026-11-20"
leitura: 6
tags: [deploy, github pages, gitlab pages, web]
summary: "El sitio funciona local, se rompe en el deploy y nadie sabe por qué. Casi siempre es el mismo detalle: el sitio no vive en la raíz."
---

Es el bug más común de sitio estático, y el más molesto de explicar:

> "Funciona local. En GitHub Pages el CSS desaparece."

No es la caché. No es Jekyll. Es la ruta.

## Dónde vive realmente el sitio

| Dónde | URL pública | Ruta base |
| --- | --- | --- |
| Vista local | `http://127.0.0.1:4000/` | `/` |
| GitHub, proyecto | `https://usuario.github.io/repo/` | `/repo` |
| GitLab, proyecto | `https://usuario.gitlab.io/repo/` | `/repo` |
| GitHub, sitio del usuario | `https://usuario.github.io/` | `/` |
| Dominio propio | `https://misitio.com/` | `/` |

Si el HTML dice `href="/assets/style.css"`, el navegador pide
`https://usuario.github.io/assets/style.css`. El archivo está en
`https://usuario.github.io/repo/assets/style.css`. Error 404. La página aparece
sin estilo y todos los links llevan al lugar equivocado.

## La corrección equivocada

La corrección equivocada es escribir el prefijo a mano:

```html
<link rel="stylesheet" href="/repo/assets/style.css">
```

Funciona hasta que corras local, o renombres el repositorio, o cambies a dominio
propio. Entonces editas veinte archivos y te equivocas en tres.

## La corrección correcta

Una función, un valor de configuración:

```html
<link rel="stylesheet" href="{{ url('/assets/style.css') }}">
<a href="{{ url('/sobre') }}">Sobre mí</a>
```

```toml
# config/routes.toml
base_url = "/repo"
```

`url()` pone el prefijo. El template no sabe dónde vive el sitio, y no necesita
saberlo.

Reglas que implementé en mis generadores:

- Prefijo siempre con barra inicial y sin barra final. `repo/` y `repo` se vuelven
  `/repo`.
- Link externo (`https://`, `mailto:`, `#ancla`) pasa intacto.
- `?query` y `#hash` sobreviven.
- Barra duplicada se colapsa.

## En el CI, sin editar archivo

Repositorio de proyecto y sitio de usuario usan el mismo código. Entonces el
valor de `base_url` tiene que salir del ambiente:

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

Un workflow sirve para todos los repositorios. Nadie olvida cambiar el prefijo.

## ¿Y la vista previa?

Si el build usa `/repo`, la vista previa también tiene que simularlo:

```bash
trails serve --base-url /repo
```

El servidor manda `/` a `/repo/` y resuelve `/repo/sobre` como `/sobre`. También
acepta `/sobre` puro, porque un link viejo en tus notas no debería romperse. El
prefijo solo coincide por segmento entero: `/repo-viejo` no es `/repo`.

## Lista antes de publicar

1. `base_url` correcto para el destino.
2. Todo `href`/`src` interno pasa por `url()`.
3. Build abierto desde un servidor, no por `file://`.
4. Ruta inexistente muestra tu `404.html`.
5. Una página de colección (`/posts/algo`) abre sin `.html`.
6. CSS e imágenes cargan con el prefijo.

Seis puntos. Cinco minutos. Evita el mensaje "¿por qué el sitio está sin estilo?".
