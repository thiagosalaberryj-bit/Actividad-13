Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
1° CUATRIMESTRE
📋🗺️🎶 ACTIVIDAD 13: GOOGLE MAPS / LEAFLET + MASHUP MULTIMEDIA -
PWD 7° 2° Grupo B (Presencial/Virtual Asincrónico - Actividades de Contingencia
y Continuidad Pedagógica) 2026
📝 Introducción: La Web en el Mundo Real
Los datos no son solo texto en una pantalla o registros en una base de datos. El
software moderno interactúa con el espacio físico. Aplicaciones de gran escala en
países de norteamérica utilizan la geolocalización para trazar rutas, monitorear
recursos o enviar alertas contextuales en base a la ubicación del usuario.
En esta actividad, aprenderán a integrar mapas dinámicos interactivos utilizando APIs
de Georreferenciación y a combinarlos en un Mashup Multimedia. Un Mashup es un
sistema híbrido que toma datos de un servicio (en este caso, coordenadas geográficas)
y los combina con otro tipo de respuesta (en este caso, salida de audio interactiva).
Profesor: Mansilla Muñoz York Elías 1
@docentedeclasesdeapoyo
Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
🧠 Conceptos Preventivos (Para no "fallar" en el intento)
Antes de empezar a programar en VS Code, revisemos tres puntos críticos para evitar
errores en su despliegue local y/o en Antigravity:
1. La API Key de Google Maps vs Leaflet.js: Google Maps es la API más famosa,
pero requiere que ingresen una tarjeta de crédito para validar la cuenta de
facturación. Como técnicos profesionales, aplicaremos la regla de adaptabilidad:
utilizaremos Leaflet.js con mapas de OpenStreetMap. Es una biblioteca de código
abierto (100% gratuita, libre de claves y de uso profesional estándar en la
industria) que funciona de forma idéntica mediante JavaScript.
2. El Error del Contenedor Invisible (CSS): El error número uno al implementar
mapas en la web es que el mapa no se muestre. Esto ocurre porque el contenedor
<div id="map"> se inicializa con una altura de 0 píxeles por defecto. Siempre
deben declarar una altura fija en su archivo CSS (ejemplo: height: 450px;) para
que el renderizado gráfico sea exitoso.
3. Coordenadas Latitud / Longitud: En programación cartográfica, las coordenadas
se representan como números decimales. Un error común es invertir el orden. El
formato correcto es siempre [Latitud, Longitud]. Para Vicente López, las
coordenadas aproximadas son [-34.5222, -58.4815].
📂 Estructura de Directorios del Proyecto
Organicen su espacio de trabajo en VSCODE o Antigravity de la siguiente forma para
evitar rutas rotas al subir a GitHub:
📁 Proyecto-Mapas
├── 📁 docs
│ └── 📄 Informe APA v7.pdf <-- plantillas disponibles en classroom/moodle
├── 📁 assets
│ └── 🎵 alerta.mp3 <-- Sonido interactivo para el mapa
├── 📄 index.html <-- Estructura de la UI
├── 📄 styles.css <-- Dimensiones y estilos del lienzo
└── 📄 script.js <-- Lógica de la API y sonido (JavaScript)
└── 📄 README.md <-- plantillas disponibles en classroom/moodle
└── 📄 LICENSE <-- plantillas disponibles en classroom/moodle
└── 📄 .gitignore <-- plantillas disponibles en classroom/moodle
Profesor: Mansilla Muñoz York Elías 2
@docentedeclasesdeapoyo
Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
🛠️ Desafío Técnico: Geolocalización Interactiva
Deben crear una interfaz web que muestre un mapa centrado en su zona de interés y
renderice marcadores dinámicos. Al hacer clic en cualquier marcador, el sistema debe
disparar un evento de sonido específico (Mashup de Audio).
📄 1. Estructura de la Interfaz (HTML - index.html)
Este archivo carga las hojas de estilo y las bibliotecas de Leaflet directamente desde su
red de distribución (CDN), prepara el contenedor del mapa y vincula su lógica.
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sistemas Georreferenciados - PWD 2026</title>
<!-- Estilos oficiales de la biblioteca Leaflet (Para renderizar los azulejos del mapa) -->
<link rel="stylesheet"
href="[https://unpkg.com/leaflet@1.9.4/dist/leaflet.css](https://unpkg.com/leaflet@1.9.4/dist/leaflet.css)" />
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="app-container">
<header>
<h1>🌍 Consola de Monitoreo Georreferenciado</h1>
<p>Hagan clic en los marcadores del mapa para desplegar información y escuchar las alertas
multimedia.</p>
</header>
<!-- Contenedor crítico donde se renderizará el mapa -->
<div id="map"></div>
</div>
<!-- Biblioteca lógica de Leaflet (JavaScript) -->
<script
src="[https://unpkg.com/leaflet@1.9.4/dist/leaflet.js](https://unpkg.com/leaflet@1.9.4/dist/leaflet.js)"></scri
pt>
<!-- Su archivo de comandos personalizado -->
<script src="script.js"></script>
</body>
</html>
Profesor: Mansilla Muñoz York Elías 3
@docentedeclasesdeapoyo
Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
🎨 2. Maquetación del Contenedor (CSS - styles.css)
Este archivo es obligatorio para dar visibilidad física al mapa responsivo.
body {
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
background-color: #1a202c;
color: #ffffff;
margin: 0;
padding: 20px;
}
.app-container {
max-width: 900px;
margin: 0 auto;
}
header {
text-align: center;
margin-bottom: 20px;
}
header h1 {
color: #4fd1c5;
margin: 0 0 10px 0;
}
/* El mapa DEBE tener una altura explícita o se renderizará invisible */
#map {
height: 450px;
width: 100%;
border-radius: 12px;
border: 3px solid #2d3748;
box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}
.popup-contenido {
color: #2d3748; /* Contraste para el texto del popup de Leaflet */
}
⚙️ 3. Lógica del Mashup (JavaScript - script.js)
Este script en JavaScript inicializa el motor de mapas, carga los mapas vectoriales,
ubica marcadores en base a coordenadas y configura el objeto Audio para que
reproduzca un sonido al hacer clic en ellos.
Profesor: Mansilla Muñoz York Elías 4
@docentedeclasesdeapoyo
Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
/**
* Integración de Mapas y Multimedia (Mashup)
* Lenguaje de programación: JavaScript (JS)
*/
// 1. Inicializamos el objeto de Audio del sistema
// Pueden usar cualquier archivo .mp3 local o este enlace público de pruebas:
const sonidoAlerta = new
Audio('[https://assets.mixkit.co/active_storage/sfx/2869/2869-84.wav](https://assets.mixkit.co/active_storage/sfx/2869
/2869-84.wav)');
// 2. Inicializamos el mapa centrado en Vicente López (EEST N°1)
// setView([Latitud, Longitud], Nivel de Zoom)
const mapa = L.map('map').setView([-34.5222, -58.4815], 14);
// 3. Cargamos los mapas (Azulejos / Tiles) de OpenStreetMap al lienzo
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
 maxZoom: 19,
 attribution: '© OpenStreetMap contributors'
}).addTo(mapa);
// 4. Base de datos simulada de ubicaciones clave
const puntosDeInteres = [
 {
 nombre: "EEST N°1 Vicente López",
 coordenadas: [-34.5222, -58.4815],
 descripcion: "Sede central de operaciones y proyectos de 7mo año."
 },
 {
 nombre: "Punto de Monitoreo Norte",
 coordenadas: [-34.5150, -58.4900],
 descripcion: "Estación de control auxiliar simulada."
 }
];
// 5. Renderizado dinámico de marcadores y triggers multimedia
puntosDeInteres.forEach(punto => {
 // Creamos un marcador físico en el mapa
 const marcador = L.marker(punto.coordenadas).addTo(mapa);

 // Diseñamos el contenido HTML interno del popup informativo
 const htmlPopup = `
 <div class="popup-contenido">
 <h3>📍 ${punto.nombre}</h3>
 <p>${punto.descripcion}</p>
 </div>
 `;

 marcador.bindPopup(htmlPopup);
 // Evento interactivo de audio (Mashup)
 // Al hacer clic en un marcador, reproducimos el sonido y mostramos el popup
 marcador.on('click', () => {
 // Reiniciamos el sonido a cero por si hacen clics rápidos seguidos
 sonidoAlerta.currentTime = 0;
 sonidoAlerta.play().catch(error => {
 console.log("El navegador bloqueó el autoplay del audio. Requiere interacción previa.");
 });
 });
});
Profesor: Mansilla Muñoz York Elías 5
@docentedeclasesdeapoyo
Materia: Proyecto de Implementación de Sitios web Dinámicos
EEST N.º 1 - “Eduardo Ader” Vicente López
7° año 2° miércoles de 17:35 a 21:45 Hs
🔗 Recursos Oficiales para Investigar (Verificables)
● Leaflet JS Reference: Documentación Oficial de Leaflet — Guía completa para
personalizar marcadores con íconos propios, trazar líneas y añadir polígonos.
● OpenStreetMap Foundation: Portal de OpenStreetMap — El servidor de mapas
cartográficos de código abierto más grande del mundo.
● MDN Web Audio API: Guía de Audio en JavaScript — Sintaxis oficial sobre el
manejo del elemento de Audio y control de reproducción.
🎯 Articulación con el Proyecto Integrador Anual
Para validar la entrega de esta actividad, los equipos de desarrollo deberán evaluar
cómo este módulo de geolocalización aporta valor funcional a su presentación en la
Expo Técnica.
Frase del día: "Un programador semi-senior no se limita a usar sistemas propietarios
costosos; diseña soluciones independientes de código abierto que resuelven problemas
reales del entorno físico." 🌍⚡
Profesor: Mansilla Muñoz York Elías 6
@docentedeclasesdeapoyo