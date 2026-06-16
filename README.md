# Actividad 13 - Mashup Multimedia: Mapas Geolocalizados + Audio

**Materia:** Proyecto de Implementación de Sitios Web Dinámicos  
**EEST N.º 1 "Eduardo Ader" - Vicente López**  
**7° año 2° - Grupo B - 2026**  
**Profesor:** Mansilla Muñoz York Elías

---

## Descripción

Sistema web que combina un mapa interactivo con reproducción de audio en un **Mashup Multimedia**. Al hacer clic sobre los marcadores georreferenciados del mapa, se dispara una alerta sonora.

---

## Stack tecnológico

- **HTML5** — Estructura de la interfaz
- **CSS3** — Estilos responsivos y visuales del mapa
- **JavaScript (ES6)** — Lógica del mapa, eventos y audio
- **Leaflet.js 1.9.4** — Biblioteca de mapas de código abierto (CDN)
- **OpenStreetMap** — Servidor de azulejos cartográficos
- **Web Audio API** — Reproducción de sonido interactivo

---

## Estructura del proyecto

```text
Actividad-13/
├── assets/
│   └── cuphead-opening-theme.mp3   -- Archivo de audio (alerta)
├── css/
│   └── style.css                   -- Estilos del mapa y layout
├── js/
│   └── script.js                   -- Lógica del mashup
├── docs/
│   └── Actividad.md                -- Consigna de la actividad
├── index.html                      -- Página principal
├── README.md
└── LICENSE.md
```

---

## Funcionalidades implementadas

- Mapa centrado en la EEST N°1 Vicente López (coordenadas `-34.529145, -58.549893`)
- Dos puntos de interés (Escuela y Obelisco) con marcadores y ventanas emergentes (popups)
- Reproducción de audio al hacer clic sobre cada marcador
- Reinicio del audio en clics sucesivos para evitar superposición
- Diseño responsivo con temática oscura

---

## Cómo ejecutar

1. Abrir la carpeta `Actividad-13` en VS Code
2. Hacer clic derecho sobre `index.html` → "Open with Live Server" (o abrir directamente en el navegador)
3. Interactuar con los marcadores del mapa

---

## Notas técnicas

- Se utiliza **Leaflet.js** en lugar de Google Maps por ser 100% gratuito y sin necesidad de API key
- El contenedor `#mapa` tiene una altura fija de `450px` para garantizar el renderizado del mapa
- El audio se encuentra en `assets/cuphead-opening-theme.mp3`

---

## Licencia

Proyecto académico para uso educativo. Licencia MIT.
