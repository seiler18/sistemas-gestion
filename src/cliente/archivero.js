/* El archivero: arranca revuelto y se ordena cuando llega a la pantalla. */

export function initArchivero() {
  for (const raiz of document.querySelectorAll('[data-archivero]')) {
    const botones = [...raiz.querySelectorAll('[data-poner]')]
    const poner = orden => {
      raiz.dataset.orden = orden
      for (const b of botones) b.setAttribute('aria-pressed', String(b.dataset.poner === orden))
    }
    let tomado = false
    for (const b of botones)
      b.addEventListener('click', () => {
        tomado = true
        poner(b.dataset.poner)
      })

    if (!document.documentElement.classList.contains('con-js')) continue
    poner('antes')
    const vigia = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        vigia.disconnect()
        // Un momento para reconocer el desorden antes de que se arregle.
        setTimeout(() => tomado || poner('despues'), 1300)
      },
      { threshold: 0.5 },
    )
    vigia.observe(raiz)
  }
}
