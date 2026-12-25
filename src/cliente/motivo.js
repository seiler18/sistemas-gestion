/* Quien llega al formulario desde un servicio lo encuentra con el motivo
   puesto: por el enlace de la misma página o por ?motivo= desde otra. */

export function initMotivo() {
  const lista = document.querySelector('form[data-formulario] select[name="motivo"]')
  if (!lista) return
  const poner = motivo => {
    if ([...lista.options].some(o => o.value === motivo)) lista.value = motivo
  }
  poner(new URLSearchParams(location.search).get('motivo'))
  document.addEventListener('click', e => {
    const a = e.target.closest?.('[data-motivo]')
    if (a) poner(a.dataset.motivo)
  })
}
