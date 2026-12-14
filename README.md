# Sabor & Sal Catering

Sitio web de una empresa de catering de Bilbao (Bizkaia), desarrollado con **HTML, CSS y JavaScript puro** (sin frameworks) como proyecto del examen final de JavaScript de Técnico Superior en Desarrollo de Aplicaciones Web.

La web presenta los servicios de la empresa, muestra una galería de sus trabajos, permite calcular un presupuesto orientativo y ofrece un mapa con la ruta hasta el local.

---

## Páginas y funcionalidades

### Inicio — index.html
- **Noticias dinámicas**: se cargan desde [`data/noticias.json`](data/noticias.json) mediante `fetch` y se insertan en la página. Si la carga falla, se muestra un mensaje de error.
- **Ventana de menús**: el usuario puede consultar los menús de catering (cóctel, banquete, brunch…) en una ventana emergente sin salir de la página.
- **Cabecera adaptativa**: la cabecera es transparente sobre la portada y pasa a ser sólida al hacer scroll.

### Galería — `views/galeria.html`
- La galería se **genera dinámicamente** a partir de un array de objetos (imagen, texto alternativo, categoría y descripción).
- **Filtros por categoría**: Todas, Cóctel, Banquete, Postres y Brunch.
- **Visor ampliado** con [Fancybox](https://fancyapps.com/fancybox/): navegación con flechas y teclado, zoom, gesto de deslizar en móvil y descripción de cada foto.

### Presupuesto — `views/presupuesto.html`
- **Cálculo en tiempo real** del presupuesto:
  - Producto: Brunch de empresa (250 €), Cóctel de bienvenida (300 €) o Banquete completo (600 €).
  - Extras: Camareros (50 €), Decoración floral (60 €), Vajilla premium (50 €) y Barra libre (120 €).
  - **Descuento por antelación** según el plazo del evento:

    | Plazo         | Descuento |
    |---------------|-----------|
    | 15 días o más | 5 %       |
    | 30 días o más | 10 %      |
    | 60 días o más | 15 %      |

- **Validación del formulario** con expresiones regulares:
  - Nombre: solo letras, máximo 15 caracteres.
  - Apellidos: solo letras, máximo 40 caracteres.
  - Teléfono: 9 dígitos.
  - Correo electrónico con formato válido.

### Contacto — `views/contacto.html`
- **Mapa interactivo** con [Leaflet](https://leafletjs.com/) y mapas de OpenStreetMap.
- **Cálculo de ruta** con [Leaflet Routing Machine](https://www.liedman.net/leaflet-routing-machine/) desde la ubicación del usuario (API de geolocalización del navegador) hasta el local en Bilbao.
- Si el usuario no concede permiso de ubicación, el mapa se centra en Bilbao y muestra un marcador con la posición del local.

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+): `fetch`, manipulación del DOM, eventos, expresiones regulares, API de geolocalización
- Librerías externas (cargadas por CDN):
  - [Leaflet 1.9.4](https://leafletjs.com/)
  - [Leaflet Routing Machine 3.2.12](https://www.liedman.net/leaflet-routing-machine/)
  - [Fancybox 5](https://fancyapps.com/fancybox/)
  - Mapas de [OpenStreetMap](https://www.openstreetmap.org/)

---

## Estructura del proyecto

```
.
├── index.html          # Página de inicio
├── css/
│   └── estilos.css     # Hoja de estilos común a todas las páginas
├── data/
│   └── noticias.json   # Noticias que se cargan en la página de inicio
├── galeria/            # Imágenes de la galería e iconos de redes sociales
├── js/
│   ├── cabecera.js     # Cambio de estilo de la cabecera al hacer scroll
│   ├── main.js         # Carga de noticias y ventana de menús (Inicio)
│   ├── galeria.js      # Galería dinámica, filtros y visor Fancybox
│   ├── presupuesto.js  # Cálculo del presupuesto y validación del formulario
│   └── mapa.js         # Mapa, geolocalización y cálculo de ruta
└── views/
    ├── galeria.html
    ├── presupuesto.html
    └── contacto.html
```

---

## Cómo ejecutarlo

El proyecto no necesita instalación, pero **debe abrirse desde un servidor local**: si se abre `index.html` con doble clic (`file://`), el navegador bloquea el `fetch` de las noticias.

**Opción 2 — Node.js**
```bash
npx serve .
```
Después, abrir en el navegador la dirección que aparece en la terminal (por ejemplo, `http://localhost:3000`).

> **Nota:** la geolocalización solo funciona en `localhost` o bajo HTTPS, y el navegador pedirá permiso para usar la ubicación. Se necesita conexión a internet para cargar las librerías por CDN y los mapas.

---

## Autor

- Humberto Valencia Volcanes — Examen final de JavaScript, Máster D (2026).

## Créditos

- Mapas © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright).
- Librerías Leaflet, Leaflet Routing Machine y Fancybox, con sus respectivas licencias.
