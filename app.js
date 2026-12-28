// Descend jusqu'à l'appli sans ajouter de # à l'adresse.
const clean = () => location.hash && history.replaceState(null, '', location.pathname + location.search)
addEventListener('load', () => setTimeout(clean)) // une fois la page descendue au bon endroit
addEventListener('hashchange', clean)
document.querySelector('.shelf').onclick = e => {
  const a = e.target.closest('a')
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
  e.preventDefault()
  const s = document.querySelector(a.hash)
  s.tabIndex = -1
  s.focus({ preventScroll: true })
  s.scrollIntoView()
}
document.getElementById('lang').onclick = () => {
  localStorage.lang = document.documentElement.lang = document.documentElement.lang === 'fr' ? 'en' : 'fr'
}
