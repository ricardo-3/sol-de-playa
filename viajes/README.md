# Sol de Viajes
Web estática mobile-first implementada en Astro + Tailwind CSS 4 a partir del diseño Figma de la agencia. No requiere backend ni una biblioteca adicional de componentes de interfaz.

## Desarrollo
Node.js 24 y npm.
```bash
npm ci
npm run dev
npm run build
npm run preview
```

## Publicación
En GitHub Pages, esta app vive en `/sol-de-playa/viajes/` sin reemplazar la aplicación de condiciones de playa que ya reside en la raíz del repositorio. El workflow de la raíz construye las dos apps y reúne sus archivos estáticos.

## Contenidos
- `src/data/home.json`: portada, catálogo y navegación (ES, PT, EN).
- `src/data/tours.json`: fichas y datos de las cuatro excursiones (ES, tal como se entregaron en Figma).
- `src/data/config.ts`: WhatsApp y enlaces de contacto. Instagram y TikTok pendientes de URL real.
- `public/assets/`: fotografías y recursos originales de Figma. Mapa Tripomatic (CC BY 4.0), datos © OpenStreetMap contributors (ODbL).
- `src/styles/global.css`: tokens de Tailwind, tipografías y clases reutilizables.

## Pendientes para producción
Confirmar las fotografías de las galerías e itinerarios, ubicaciones exactas de recogida y valoraciones reales. El bloque de restaurante reproduce la promoción de ejemplo indicada en Figma, no una oferta comercial confirmada.
