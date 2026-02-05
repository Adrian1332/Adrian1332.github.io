import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__link'))
    const sections = links
      .map((a) => document.querySelector<HTMLElement>(a.getAttribute('href') || ''))
      .filter(Boolean) as HTMLElement[]

    function setActive(hash: string) {
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === hash))
    }

    function onScroll() {
      const y = window.scrollY + 140
      let current = sections[0]?.id ? `#${sections[0].id}` : ''
      for (const s of sections) {
        if (s.offsetTop <= y) current = `#${s.id}`
      }
      if (current) setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    links.forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')
        const target = id ? document.querySelector(id) : null
        if (!target) return
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.pushState(null, '', id)
        setActive(id || '')
      })
    })

    const scrollDownBtn = document.getElementById('scrollDown')
    const scrollDownHandler = () => {
      const next = document.querySelector('#uslugi') || document.querySelector('section.section')
      if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    scrollDownBtn?.addEventListener('click', scrollDownHandler)

    const techbar = document.getElementById('techbar')
    const enter = () => { if (techbar) techbar.style.animationPlayState = 'paused' }
    const leave = () => { if (techbar) techbar.style.animationPlayState = 'running' }
    techbar?.addEventListener('mouseenter', enter)
    techbar?.addEventListener('mouseleave', leave)

    return () => {
      window.removeEventListener('scroll', onScroll)
      links.forEach((a) => a.replaceWith(a.cloneNode(true)))
      scrollDownBtn?.removeEventListener('click', scrollDownHandler)
      techbar?.removeEventListener('mouseenter', enter)
      techbar?.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <div className="bg">
        <div className="bg__grid" />
        <div className="bg__glow bg__glow--left" />
        <div className="bg__glow bg__glow--right" />
        <div className="bg__noise" />
      </div>

      <header className="topbar">
        <div className="container topbar__inner">
          <a className="pill pill--contact" href="#kontakt" aria-label="Skontaktuj się">
            <span className="pill__avatar">
              <img src="/assets/avatar.jpg" alt="Avatar" />
              <span className="pill__status" aria-hidden="true" />
            </span>
            <span className="pill__text">Skontaktuj się</span>
          </a>

          <nav className="nav" aria-label="Nawigacja">
            <a className="nav__link is-active" href="#omnie">O mnie</a>
            <a className="nav__link" href="#uslugi">Czym się zajmuję?</a>
            <a className="nav__link" href="#opinie">Opinie</a>
            <a className="nav__link" href="#kontakt">Kontakt</a>
          </nav>

          <div className="social">
            <a className="social__icon" href="#" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM.5 23.5h4V7.98h-4V23.5ZM8.5 7.98h3.83v2.12h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v9.36h-4v-8.3c0-1.98-.04-4.52-2.75-4.52-2.75 0-3.17 2.15-3.17 4.38v8.44h-4V7.98Z"/></svg>
            </a>
            <a className="social__icon" href="#" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.25.76-.54v-2.1c-3.1.68-3.75-1.3-3.75-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.7.08-.7.08-.7 1.12.08 1.7 1.15 1.7 1.15.98 1.7 2.58 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.42.1-2.96 0 0 .94-.3 3.08 1.15a10.6 10.6 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.6 1.54.22 2.68.1 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.6 5.23-5.1 5.5.4.35.76 1.04.76 2.1v3.1c0 .3.2.64.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>
            </a>
            <a className="social__icon" href="#" aria-label="WhatsApp" title="WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.78 11.78 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.83c0 2.08.54 4.12 1.57 5.93L0 24l6.43-1.69a11.8 11.8 0 0 0 5.61 1.43h.01c6.54 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.37-8.42Zm-8.48 18.2h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.22-3.81 1 1.02-3.71-.24-.38a9.86 9.86 0 0 1-1.5-5.24c0-5.45 4.44-9.9 9.91-9.9 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.47-4.45 9.94-9.87 9.94Zm5.43-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.74-1.65-2.03-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.53.08-.8.38-.27.3-1.05 1.03-1.05 2.52 0 1.48 1.08 2.92 1.23 3.12.15.2 2.13 3.25 5.17 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35Z"/></svg>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="omnie">
          <div className="container hero__inner">
            <div className="hero__left">
              <span className="hero__line" aria-hidden="true" />

              <h1 className="hero__title">
                Jestem <span className="hero__name">Adrian</span>,<br />
                <span className="hero__role">Web Developer</span>
              </h1>

              <p className="hero__desc">
                Specjalizuję się w tworzeniu responsywnych, szybkich i łatwych w obsłudze stron internetowych.
                Od ponad trzech lat rozwijam swoje umiejętności w pracy nad rzeczywistymi projektami.
              </p>

              <div className="hero__actions">
                <a className="btn btn--primary" href="#kontakt">
                  <span className="btn__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M21.9 2.6a1 1 0 0 0-1-.2L2.8 9.3a1 1 0 0 0 .1 1.9l7.2 2.2 2.2 7.2a1 1 0 0 0 1.9.1l6.9-18.1a1 1 0 0 0-.2-1Zm-8.6 16.1-1.4-4.6 5.8-5.8-7.3 4.9-4.6-1.4 16.2-6.2-8.7 12.1Z"/></svg>
                  </span>
                  Współpraca
                </a>

                <button className="circle" id="scrollDown" aria-label="Przewiń w dół">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16.5 5.5 10l1.4-1.4L12 13.7l5.1-5.1L18.5 10 12 16.5Z"/></svg>
                </button>
              </div>
            </div>

            <div className="hero__right">
              <div className="portrait">
                <img src="/assets/portrait.png" alt="Zdjęcie Adriana" />
                <div className="portrait__shadow" />
              </div>

              <div className="service service--top" aria-label="Sklepy e-Commerce">
                <div className="service__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 .001 4A2 2 0 0 0 17 18ZM6.2 6l.3 2h13.9a1 1 0 0 1 1 .9l.6 6a2 2 0 0 1-2 2.1H8a2 2 0 0 1-2-1.6L4.4 4H2a1 1 0 1 1 0-2h3.2a1 1 0 0 1 1 .8L6.2 6Zm1 4 .7 4.8a.5.5 0 0 0 .5.4h12a.5.5 0 0 0 .5-.5l-.4-4.7H7.2Z"/></svg>
                </div>
                <div className="service__text">
                  <div className="service__title">Sklepy e-Commerce</div>
                  <div className="service__desc">Profesjonalne i bezpieczne sklepy WooCommerce.</div>
                </div>
              </div>

              <div className="service service--bottom" aria-label="Strony WWW">
                <div className="service__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v2H2V6a2 2 0 0 1 2-2Zm18 6v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8h20Zm-5 2H7a1 1 0 1 0 0 2h10a1 1 0 1 0 0-2Zm-6 4H7a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2Z"/></svg>
                </div>
                <div className="service__text">
                  <div className="service__title">Strony WWW</div>
                  <div className="service__desc">Nowoczesne i responsywne strony internetowe.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="uslugi">
          <div className="container">
            <h2 className="section__title">Czym się zajmuję?</h2>
            <p className="section__lead">Poniżej możesz rozbudować sekcję o projekty/usługi — zostawiłem gotową typografię.</p>

            <div className="cards">
              <article className="card"><h3>Landing pages</h3><p>Szybkie strony sprzedażowe z naciskiem na konwersję.</p></article>
              <article className="card"><h3>WordPress / WooCommerce</h3><p>Sklepy i strony firmowe — optymalizacja, bezpieczeństwo, UX.</p></article>
              <article className="card"><h3>Front-end</h3><p>Nowoczesny UI w HTML/CSS/JS lub React — responsywnie i wydajnie.</p></article>
            </div>
          </div>
        </section>

        <section className="section" id="opinie">
          <div className="container">
            <h2 className="section__title">Opinie</h2>
            <div className="cards">
              <article className="card"><h3>Firma X</h3><p>“Świetny kontakt, szybkie wdrożenie i bardzo dobra jakość.”</p></article>
              <article className="card"><h3>Sklep Y</h3><p>“WooCommerce działa szybciej, a zamówienia spadły z błędów do zera.”</p></article>
              <article className="card"><h3>Klient Z</h3><p>“Strona wygląda premium i jest czytelna na telefonie.”</p></article>
            </div>
          </div>
        </section>

        <section className="section" id="kontakt">
          <div className="container">
            <h2 className="section__title">Kontakt</h2>
            <p className="section__lead">Napisz do mnie: <a className="link" href="mailto:kontakt@twojadomena.pl">kontakt@twojadomena.pl</a></p>
          </div>
        </section>

        <div className="techbar" aria-label="Technologie">
          <div className="techbar__inner" id="techbar">
            <span>HTML</span>
            <span>WORDPRESS</span>
            <span>JAVASCRIPT</span>
            <span>CSS</span>
            <span>WOOCOMMERCE</span>
            <span>REACT</span>
            <span>SASS</span>
            <span>GITHUB</span>

            <span aria-hidden="true">HTML</span>
            <span aria-hidden="true">WORDPRESS</span>
            <span aria-hidden="true">JAVASCRIPT</span>
            <span aria-hidden="true">CSS</span>
            <span aria-hidden="true">WOOCOMMERCE</span>
            <span aria-hidden="true">REACT</span>
            <span aria-hidden="true">SASS</span>
            <span aria-hidden="true">GITHUB</span>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
