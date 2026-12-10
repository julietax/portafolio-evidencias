# Portafolio de Evidencias — Cómputo en la Nube

## Cómo correrlo en tu computadora
1. Instala [Node.js](https://nodejs.org/) si no lo tienes.
2. Abre una terminal dentro de esta carpeta y corre:
   ```
   npm install
   npm start
   ```
3. Se abrirá en `http://localhost:3000`.

## Cómo agregar tus evidencias
No necesitas tocar el diseño. Solo edita el archivo:
```
src/data/evidencias.js
```
y copia/pega un objeto nuevo dentro del arreglo por cada evidencia (actividad,
práctica, examen, etc.) que quieras mostrar. Los campos son: `titulo`, `fecha`,
`descripcion`, `resultados`, `reflexion`.

## Estructura de páginas
El sitio ahora usa React Router: cada sección es su propia pantalla con su
propia URL, no un scroll de corrido.

| URL | Página |
|---|---|
| `/` | Inicio (portada + menú a cada sección) |
| `/introduccion` | Introducción |
| `/objetivos` | Objetivos |
| `/evidencias` | Evidencias |
| `/reflexion` | Reflexión final |
| `/conclusion` | Conclusión |
| `/anexos` | Anexos |

## Cómo editar cada sección
Cada página vive en su propio archivo dentro de `src/pages/`. Ahí mismo
están marcados con `TODO` los textos que debes reemplazar por los tuyos.

Como cambió `package.json` (se agregó `react-router-dom`), si ya habías
corrido `npm install` antes, vuelve a correrlo para descargar la nueva
dependencia.

## Cómo publicarlo con una URL (para entregar el sitio)
Opciones gratuitas y rápidas:
- **Vercel** (recomendado, muy simple): sube el proyecto a un repositorio de
  GitHub y conéctalo en vercel.com, o usa `npx vercel` desde la terminal.
- **Netlify**: corre `npm run build` y arrastra la carpeta `build/` a
  netlify.com/drop.
- **GitHub Pages**: sigue la guía oficial de `create-react-app` para GitHub
  Pages.

## Sobre el entregable completo de la actividad
Según la guía del curso, además del sitio necesitas:
1. Un video de máximo 3 minutos (subido a YouTube, Drive u otra plataforma
   de hosting) mostrando tu portafolio.
2. Un documento PDF con la URL del video y tus datos como autor, subido a
   Educatec.

Si quieres, puedo ayudarte a armar ese PDF cuando tengas la URL del video.
