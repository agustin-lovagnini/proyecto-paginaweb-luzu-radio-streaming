# Luzu TV Streaming

Aplicación web de práctica inspirada en Luzu TV, desarrollada con React y Vite. Permite explorar la programación, consultar horarios y equipos, acceder a la transmisión y descubrir videos recientes.

> Proyecto independiente, no oficial, realizado con fines de desarrollo y estudio. No tiene fines de lucro.

**Estado:** versión 2 publicada.

**Sitio publicado:** [Ver en GitHub Pages](https://agustin-lovagnini.github.io/proyecto-paginaweb-luzu-radio-streaming/)

## Evolución visual

Las capturas muestran el diseño anterior y el rediseño de la versión 2. El contenido, los videos y los horarios pueden variar respecto de las imágenes.

### Escritorio

| Versión 1 · diseño anterior | Versión 2 · rediseño |
| --- | --- |
| ![Inicio anterior en escritorio](public/img/readme/vista-desktop/version-1/presentacion-index.png) | ![Inicio rediseñado en escritorio](public/img/readme/vista-desktop/version-2/presentacion-index-v2.webp) |

[Ver galería anterior](public/img/readme/vista-desktop/version-1/contenido-galeria-index.png) · [Ver detalle de programa en la versión 2](public/img/readme/vista-desktop/version-2/detalle-programa-v2.webp)

### Móvil

| Versión 1 · diseño anterior | Versión 2 · rediseño |
| --- | --- |
| ![Inicio anterior en móvil](public/img/readme/vista-mobile/version-1/presentacion-index-mobile.png) | ![Inicio rediseñado en móvil](public/img/readme/vista-mobile/version-2/presentacion-index-mobile-v2.webp) |

[Ver galería anterior](public/img/readme/vista-mobile/version-1/contenido-galeria-index-mobile.png) · [Ver menú anterior](public/img/readme/vista-mobile/version-1/menu-hamburguesa-mobile.png) · [Ver menú actual](public/img/readme/vista-mobile/version-2/menu-hamburguesa-mobile-v2.webp) · [Ver detalle actual](public/img/readme/vista-mobile/version-2/detalle-programa-mobile-v2.webp)

## Funcionalidades

- **Inicio y transmisión:** sección de vivo y acceso a la programación; se muestra una imagen alternativa fuera del horario programado.
- **Programas:** catálogo con filtros por día y opción on demand, horarios y acceso al detalle de cada programa.
- **Detalle:** presentación, descripción, integrantes, redes sociales y próximos programas.
- **Videos recientes:** consulta a una función de Supabase con respaldo local si la consulta falla. La lista de respaldo puede quedar desactualizada.
- **Idiomas:** español, inglés y portugués, con preferencia guardada en el navegador.
- **Diseño adaptable:** interfaz para móvil, tablet y escritorio, con menú y selector adaptados a pantallas más pequeñas.
- **Enlaces compartidos:** metadatos SEO, Open Graph y Twitter Cards con imagen general de LUZU TV; cada detalle generado tiene su propia dirección canónica y `og:url`.

## Tecnologías

- React y React Router
- Vite y JavaScript
- CSS por componente
- i18next para traducciones
- YouTube Data API, Supabase y GitHub Actions para los videos recientes
- Font Awesome para iconos

## Ejecutar el proyecto

Requisitos: Node.js y npm. Los workflows utilizan Node.js 22.

```bash
npm install
npm run dev
```

Abrí la dirección local que indique Vite, normalmente `http://localhost:5173/`.

Para abrirlo desde un celular conectado a la misma red Wi-Fi:

```bash
npm run dev -- --host 0.0.0.0
```

Abrí en el celular la dirección **Network** que muestre Vite. La computadora y el celular deben estar en la misma red y la terminal debe permanecer abierta.

## Comprobar y compilar

```bash
npm run lint
npm run build
npm run preview
```

`build` genera `dist/` y crea dentro de esa carpeta las páginas necesarias para abrir directamente cada programa. `preview` permite probar localmente esa compilación. `dist/` es una carpeta generada, ignorada por Git, que no se edita a mano.

## Videos y publicación

Los videos recientes se actualizan automáticamente y cuentan con un respaldo local si la consulta falla. La aplicación se publica en GitHub Pages mediante GitHub Actions.

## Estructura principal

```text
.github/workflows/       # Automatizaciones de GitHub Actions
public/
  img/                  # Imágenes, logos y capturas del README
  respaldo-videos-youtube.json
scripts/                # Actualización de videos y generación de páginas
src/
  app/                  # Rutas y composición de la aplicación
  components/           # Componentes reutilizables
  data/                 # Datos de programas, integrantes y redes
  i18n/                 # Traducciones
  pages/                # Inicio y detalle de programa
  utils/                # Funciones compartidas
index.html              # Entrada HTML y metadatos generales
vite.config.js          # Configuración de Vite
```
