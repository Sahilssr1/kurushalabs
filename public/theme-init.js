/* Sets the colour theme before first paint, so a dark-theme visitor never sees
   a light flash. Kept as a file, not inline, because the CSP allows only
   same-origin scripts. Keep the storage key and colours in sync with
   src/lib/theme.js. */
;(function () {
  var stored = null
  try {
    stored = localStorage.getItem('kl-theme')
  } catch {
    // Storage blocked: fall back to the system setting
  }
  var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = dark ? '#251c3e' : '#f4ece8'
})()
