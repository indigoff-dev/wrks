# WRKS Americas — sitio web

Sitio estático (HTML, CSS y JavaScript sin build) para WRKS Americas.

## Estructura

```
wrks/
├── index.html            # Home
├── shades.html           # Páginas de catálogo por categoría
├── drapes.html
├── acoustic.html
├── upholstery.html
├── flooring.html
├── furniture.html
├── facades.html
├── finishes.html
├── downloads.html        # Descargas y recursos
└── assets/
    ├── css/
    │   ├── styles.css    # Tokens, tipografía y estilos base
    │   └── home.css      # Estilos de layout ("Monolith")
    ├── js/
    │   ├── app.js        # Header, footer y navegación compartidos
    │   ├── catalog.js    # Render de las páginas de catálogo
    │   └── data/         # Datos de producto, un archivo por categoría
    └── fonts/            # Gotham (.otf)
```

Las páginas HTML viven en la raíz para mantener URLs simples (`/shades.html`).
Todo lo demás está en `assets/`.

## Desarrollo local

```bash
python3 -m http.server 4174
```

Luego abre http://localhost:4174.

## Caché

Los archivos CSS y JS se cargan con un parámetro de versión (`?v=23`). Al cambiar
un archivo, sube ese número en las páginas HTML para que el navegador cargue la
versión nueva.
