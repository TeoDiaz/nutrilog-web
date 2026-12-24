// Se ejecuta antes de pintar para no mostrar un destello del tema contrario.
;(function () {
  var stored = null
  try {
    stored = localStorage.getItem('theme')
  } catch { /* almacenamiento bloqueado: se usa el tema del sistema */ }
  var dark = stored === 'dark' || (stored !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
})()
