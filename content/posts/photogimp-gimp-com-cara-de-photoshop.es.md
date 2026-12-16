---
title: "PhotoGIMP: GIMP con cara de Photoshop"
date: "2026-12-16"
leitura: 5
tags: [linux, apps, gimp, design]
summary: "PhotoGIMP no es un editor nuevo: es un parche que reorganiza GIMP 3 para quien viene de Photoshop. ¿Vale la pena? Depende de lo que quieras de tu flujo de trabajo."
---

Quien deja Photoshop y abre GIMP por primera vez suele tener la misma reacción:
las herramientas están en otro lugar, los atajos son otros y el espacio del
lienzo parece más chico de lo que debería. **PhotoGIMP** existe para resolver
exactamente esa fricción.

## Qué es

PhotoGIMP es un parche comunitario para **GIMP 3+**, mantenido por la gente de
Diolinux. La palabra importante es *parche*: no es un programa aparte y no
reemplaza a GIMP. Instalas el GIMP normal y aplicas PhotoGIMP encima de la
configuración de tu perfil.

Lo que cambia después de aplicarlo:

- La caja de herramientas pasa a una sola columna, como en Photoshop.
- Los atajos de teclado siguen la documentación oficial de Adobe para Windows.
- El lienzo gana espacio, con paneles y barras más compactos.
- El menú y el diseño se acercan a lo que espera un usuario de Photoshop.
- Pantalla de inicio, icono y nombre propios, con una entrada `.desktop` en el
  menú.

## Cómo instalarlo en Linux

El camino más simple es bajar la versión más reciente del
[repositorio de PhotoGIMP](https://github.com/Diolinux/PhotoGIMP) y copiar los
archivos al perfil de GIMP, que está en `~/.config/GIMP/3.0/`.

1. Abre GIMP una vez y ciérralo, para que cree la carpeta de configuración.
2. Haz copia de seguridad de `~/.config/GIMP/3.0/` antes de tocar nada.
3. Extrae el contenido de PhotoGIMP dentro de esa carpeta.
4. Abre GIMP de nuevo. El diseño ya viene al estilo Photoshop.

Si usas GIMP 3.2, la versión que llegó a Ubuntu 26.04 LTS y Linux Mint 27,
revisa las notas de la release del parche, porque cada versión mayor de GIMP
cambia algún detalle de tema o de rutas.

## ¿Vale la pena?

Para quien deja Photoshop de verdad: sí. PhotoGIMP quita la fricción inicial y
te deja trabajar mientras aprendes las diferencias reales de GIMP, que son los
filtros, los modos de fusión y el trabajo con texto.

Para quien usa GIMP hace años: quizás no. El diseño por defecto está bien y
mucha gente prefiere los atajos originales. Lo ideal es probar con un perfil
aparte, o simplemente guardar tu carpeta `~/.config/GIMP` vieja para volver
atrás.

Lo que me gusta de PhotoGIMP es la intención: no intenta esconder que GIMP es
otro programa. Solo arma el puente para que el paso siguiente no duela. Y en un
sistema donde nadie necesita una suscripción para editar una imagen, un puente
así vale oro.

Si quieres compararlo con otra propuesta abierta y más reciente, también
escribí sobre [ArtCraft](/posts/artcraft-apps-em-rust), la familia de apps en
Rust que intenta reconstruir Photoshop y Office desde cero.
