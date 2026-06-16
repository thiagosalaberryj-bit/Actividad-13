function crearMapa() {
  const mapa = L.map('mapa').setView([-34.529145, -58.549893], 14)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa)

  return mapa
}

function crearAlerta(ubicacion) {
  const alerta = new Audio(ubicacion)
  return alerta
}

function crearListadoDePuntos() {
  return [
    {
      nombre: 'EEST N\u00B01 Vicente L\u00F3pez',
      coordenadas: [-34.529145, -58.549893],
      descripcion: 'La mejor tecnica.'
    },
    {
      nombre: 'Obelisco',
      coordenadas: [-34.6037, -58.3816],
      descripcion: 'Monumento hist\u00F3rico emblem\u00E1tico de la Ciudad de Buenos Aires.'
    }
  ]
}

function construirMarcador(punto, mapa) {
  const marcador = L.marker(punto.coordenadas).addTo(mapa)

  const contenidoPopup = `
    <div class="texto-popup">
      <h3>${punto.nombre}</h3>
      <p>${punto.descripcion}</p>
    </div>
  `

  marcador.bindPopup(contenidoPopup)
  return marcador
}

function configurarEventoDeAudio(marcador, sonido) {
  marcador.on('click', function () {
    sonido.currentTime = 0
    sonido.play()
  })
}

function inicializarSistema() {
  const sonidoAlerta = crearAlerta('assets/cuphead-opening-theme.mp3')
  const mapa = crearMapa()
  const puntos = crearListadoDePuntos()

  puntos.forEach(function (punto) {
    const marcador = construirMarcador(punto, mapa)
    configurarEventoDeAudio(marcador, sonidoAlerta)
  })
}

inicializarSistema()
