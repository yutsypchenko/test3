import { useState } from 'react'

type Flower = {
  name: string
  description: string
  price: string
  image: string
  tag?: string
}

const flowers: Flower[] = [
  {
    name: 'Ранковий дотик',
    description: 'Ніжні сезонні квіти у пастельних відтінках',
    price: 'від 1 250 ₴',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=85',
    tag: 'Бестселер',
  },
  {
    name: 'Теплі обійми',
    description: 'Троянди та еустоми для найрідніших',
    price: 'від 1 490 ₴',
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Квітковий настрій',
    description: 'Яскравий мікс квітів, що дарує усмішку',
    price: 'від 1 100 ₴',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=85',
  },
]

const perks = [
  { icon: '✿', title: 'Свіжі квіти', text: 'Обираємо найкращі сезонні квіти щодня.' },
  { icon: '♡', title: 'З любов’ю', text: 'Кожен букет створюємо вручну та з увагою до деталей.' },
  { icon: '↗', title: 'Доставка', text: 'Доставимо ваше квіткове привітання вчасно.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formSent, setFormSent] = useState(false)
  const [phoneCopied, setPhoneCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText('+380671234567')
      setPhoneCopied(true)
      setCopyError(false)
      window.setTimeout(() => setPhoneCopied(false), 2000)
    } catch {
      setCopyError(true)
      setPhoneCopied(false)
    }
  }

  return (
    <>
      <div className="announcement-bar">Квіти, що говорять замість слів <span>✿</span> Доставка містом</div>
      <nav className="navbar navbar-expand-lg site-nav">
        <div className="container">
          <a className="navbar-brand brand-mark" href="#home" onClick={closeMenu}>пелюстка<span>.</span></a>
          <button
            className="navbar-toggler"
            type="button"
            aria-label="Відкрити меню"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
              <li className="nav-item"><a className="nav-link" href="#bouquets" onClick={closeMenu}>Букети</a></li>
              <li className="nav-item"><a className="nav-link" href="#about" onClick={closeMenu}>Про нас</a></li>
              <li className="nav-item"><a className="nav-link" href="#contacts" onClick={closeMenu}>Контакти</a></li>
              <li className="nav-item"><a className="btn btn-dark-green nav-order" href="#contacts" onClick={closeMenu}>Замовити букет <span>↗</span></a></li>
            </ul>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5 hero-copy">
                <p className="eyebrow"><span /> КВІТКОВА МАЙСТЕРНЯ</p>
                <h1>Трохи квітів.<br /><em>Багато</em> почуттів.</h1>
                <p className="hero-description">Створюємо букети, які стають теплими спогадами. Для важливих зустрічей, маленьких радощів і просто так.</p>
                <div className="d-flex flex-wrap align-items-center gap-3 hero-actions">
                  <a className="btn btn-dark-green btn-lg" href="#bouquets">Обрати букет <span>↗</span></a>
                  <a className="text-link" href="#about">Наша історія <span>→</span></a>
                </div>
                <div className="hero-note"><span className="note-flower">✿</span><span>Зібрано вручну<br /><strong>з турботою про кожну пелюстку</strong></span></div>
              </div>
              <div className="col-lg-7">
                <div className="hero-image-wrap">
                  <img className="hero-image" src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1500&q=90" alt="Ніжний букет квітів у природних відтінках" />
                  <div className="image-sticker"><span>✳</span><small>Краса<br />у простому</small></div>
                  <div className="image-caption">КОЛЕКЦІЯ <strong>«НАТХНЕННЯ ПРИРОДОЮ»</strong></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="blooming-bouquet-section" aria-label="Анімований великий букет квітів">
          <div className="container">
            <div className="blooming-bouquet-card">
              <div className="blooming-bouquet-copy">
                <p className="eyebrow">ТРОХИ МАГІЇ КВІТІВ</p>
                <h2>Букет, що <em>розквітає</em></h2>
                <p>Наче щойно зібраний у квітковому саду — великий, ніжний і сповнений тепла.</p>
              </div>
              <div className="blooming-bouquet-art">
                <span className="bouquet-sparkle sparkle-one">✧</span>
                <span className="bouquet-sparkle sparkle-two">✳</span>
                <div className="real-bouquet-scene">
                  <svg className="botanical-bouquet" viewBox="0 0 620 500" role="img" aria-label="Великий букет рожевих, кремових та персикових квітів із листям">
                    <defs>
                      <radialGradient id="petalPink" cx="38%" cy="30%"><stop offset="0" stopColor="#fff5ed"/><stop offset=".62" stopColor="#e9a9aa"/><stop offset="1" stopColor="#bd737e"/></radialGradient>
                      <radialGradient id="petalCream" cx="35%" cy="28%"><stop offset="0" stopColor="#fffdf0"/><stop offset=".7" stopColor="#f1dfbd"/><stop offset="1" stopColor="#c9a77d"/></radialGradient>
                      <radialGradient id="petalPeach" cx="35%" cy="28%"><stop offset="0" stopColor="#fff0df"/><stop offset=".7" stopColor="#e9ad91"/><stop offset="1" stopColor="#b97869"/></radialGradient>
                      <radialGradient id="flowerHeart"><stop offset="0" stopColor="#754b36"/><stop offset=".5" stopColor="#b88750"/><stop offset="1" stopColor="#e6c27b"/></radialGradient>
                      <linearGradient id="leafGreen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#718b67"/><stop offset="1" stopColor="#294936"/></linearGradient>
                      <linearGradient id="wrapPaper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f7e9dc"/><stop offset="1" stopColor="#d7bca9"/></linearGradient>
                    </defs>
                    <ellipse cx="315" cy="454" rx="190" ry="20" fill="#6d6252" opacity=".13"/>
                    <g className="bouquet-stems" fill="none" stroke="#456448" strokeWidth="5" strokeLinecap="round">
                      <path d="M302 210 Q292 315 230 414"/><path d="M325 190 Q326 310 300 425"/><path d="M350 205 Q365 315 385 420"/>
                      <path d="M265 245 Q245 330 190 400"/><path d="M375 245 Q405 330 445 400"/><path d="M220 280 Q205 345 160 392"/><path d="M410 280 Q430 340 485 395"/>
                    </g>
                    <g className="bouquet-leaf-cluster" fill="url(#leafGreen)" stroke="#34533a" strokeWidth="1.5">
                      <path d="M252 315 Q190 260 177 305 Q203 344 252 315Z"/><path d="M254 340 Q292 275 320 302 Q310 342 254 340Z"/>
                      <path d="M350 320 Q395 265 421 296 Q411 334 350 320Z"/><path d="M390 350 Q455 310 470 342 Q442 373 390 350Z"/>
                      <path d="M210 360 Q155 325 145 357 Q168 388 210 360Z"/><path d="M300 370 Q260 330 242 360 Q263 390 300 370Z"/>
                      <path d="M365 375 Q390 330 416 353 Q407 387 365 375Z"/>
                    </g>
                    <path d="M170 300 Q115 360 180 480 Q310 510 445 480 Q510 360 445 300 Q310 350 170 300Z" fill="url(#wrapPaper)" opacity=".92" stroke="#d3b9a7" strokeWidth="2"/>
                    <path d="M170 300 Q300 365 445 300" fill="none" stroke="#fff8ef" strokeWidth="5" opacity=".8"/>
                    <g className="bouquet-ribbon" fill="none" stroke="#b77e72" strokeWidth="10" strokeLinecap="round">
                      <path d="M278 385 Q310 405 342 385"/><path d="M300 393 Q265 430 245 415"/><path d="M320 393 Q354 430 375 414"/>
                    </g>
                    <g className="bloom bloom-1" transform="translate(205 175) scale(.92)"><use href="#flowerPink"/></g>
                    <g className="bloom bloom-2" transform="translate(300 125) scale(1.05)"><use href="#flowerCream"/></g>
                    <g className="bloom bloom-3" transform="translate(400 175) scale(.94)"><use href="#flowerPeach"/></g>
                    <g className="bloom bloom-4" transform="translate(145 255) scale(.72)"><use href="#flowerCream"/></g>
                    <g className="bloom bloom-5" transform="translate(475 255) scale(.75)"><use href="#flowerPink"/></g>
                    <g className="bloom bloom-6" transform="translate(255 265) scale(.78)"><use href="#flowerPeach"/></g>
                    <g className="bloom bloom-7" transform="translate(365 270) scale(.8)"><use href="#flowerPink"/></g>
                    <g id="flowerPink" className="flower-shape"><g fill="url(#petalPink)" stroke="#c47d86" strokeWidth="1"><ellipse cy="-23" rx="13" ry="28"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(45)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(90)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(135)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(180)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(225)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(270)"/><ellipse cy="-23" rx="13" ry="28" transform="rotate(315)"/></g><circle r="13" fill="url(#flowerHeart)"/><circle r="5" fill="#704a34"/></g>
                    <g id="flowerCream" className="flower-shape"><g fill="url(#petalCream)" stroke="#d6bd91" strokeWidth="1"><ellipse cy="-22" rx="12" ry="27"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(40)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(80)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(120)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(160)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(200)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(240)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(280)"/><ellipse cy="-22" rx="12" ry="27" transform="rotate(320)"/></g><circle r="12" fill="url(#flowerHeart)"/><circle r="4" fill="#704a34"/></g>
                    <g id="flowerPeach" className="flower-shape"><g fill="url(#petalPeach)" stroke="#c88c76" strokeWidth="1"><ellipse cy="-22" rx="13" ry="28"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(45)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(90)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(135)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(180)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(225)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(270)"/><ellipse cy="-22" rx="13" ry="28" transform="rotate(315)"/></g><circle r="12" fill="url(#flowerHeart)"/><circle r="4" fill="#704a34"/></g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <p>Квіти — це мова, яку розуміє серце.</p>
            <span>Знайди свій спосіб сказати «люблю» <b>✳</b></span>
          </div>
        </section>

        <section className="bouquets-section section-space" id="bouquets">
          <div className="container">
            <div className="section-heading d-flex flex-column flex-md-row justify-content-between align-items-md-end">
              <div><p className="eyebrow">НАШІ ФАВОРИТИ</p><h2>Букети з <em>характером</em></h2></div>
              <div className="bouquet-count" aria-live="polite"><span className="bouquet-count-number">{flowers.length}</span><span className="bouquet-count-label">букети в каталозі</span></div>
              <p>Кожна композиція — маленька історія,<br className="d-none d-md-block" /> створена саме для особливого моменту.</p>
            </div>
            <div className="row g-4 bouquet-grid">
              {flowers.map((flower, index) => (
                <div className="col-md-6 col-lg-4" key={flower.name}>
                  <article className="flower-card">
                    <div className="flower-photo-wrap">
                      <img src={flower.image} alt={flower.name} loading="lazy" />
                      {flower.tag && <span className="flower-tag">{flower.tag}</span>}
                      <span className="flower-number">0{index + 1}</span>
                    </div>
                    <div className="flower-info">
                      <div><h3>{flower.name}</h3><p>{flower.description}</p></div>
                      <strong>{flower.price}</strong>
                    </div>
                  </article>
                </div>
              ))}
            </div>
            <div className="text-center mt-5"><a href="#contacts" className="btn btn-outline-green">Замовити індивідуальний букет <span>↗</span></a></div>
          </div>
        </section>

        <section className="about-section section-space" id="about">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 about-visual">
                <img src="https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=1100&q=85" alt="Флорист створює квіткову композицію" loading="lazy" />
                <div className="about-stamp">від серця<br /><span>✿</span><br />до серця</div>
              </div>
              <div className="col-lg-5 offset-lg-1 about-copy">
                <p className="eyebrow">ТРОХИ ПРО НАС</p>
                <h2>Краса, що<br />починається з <em>уваги</em></h2>
                <p>«Пелюстка» — невелика квіткова майстерня для тих, хто цінує щирість у деталях. Ми віримо, що букет не повинен чекати особливого приводу — іноді він і є приводом.</p>
                <p>Підбираємо сезонні квіти, поєднуємо відтінки та створюємо композиції з характером — так, щоб кожна з них розповідала вашу історію.</p>
                <a className="text-link" href="#contacts">Познайомитися ближче <span>→</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="perks-section section-space" aria-label="Наші переваги квіткової майстерні">
          <div className="container">
            <div className="text-center perks-heading"><p className="eyebrow">НАШІ ПЕРЕВАГИ</p><h2>Турбота у <em>кожній деталі</em></h2></div>
            <div className="row g-4 mt-2">
              {perks.map((perk) => (
                <div className="col-md-4" key={perk.title}>
                  <div className="perk-card"><span className="perk-icon">{perk.icon}</span><h3>{perk.title}</h3><p>{perk.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-space" id="contacts">
          <div className="container">
            <div className="contact-panel">
              <div className="row g-5 align-items-center">
                <div className="col-lg-6">
                  <p className="eyebrow">БУДЕМО НА ЗВ’ЯЗКУ</p>
                  <h2>Нехай сьогодні<br />розквітне <em>щось гарне</em></h2>
                  <p className="contact-lead">Розкажіть, для кого букет — ми допоможемо підібрати квіти, які скажуть саме те, що потрібно.</p>
                  <div className="contact-details">
                    <div className="contact-item phone-contact"><span className="contact-icon" aria-hidden="true" title="Зателефонувати">☎</span><div className="contact-item-content"><span>ТЕЛЕФОН</span><div className="phone-number-row"><a href="tel:+380671234567">+38 (067) 123 45 67</a><button className={`phone-copy-button ${phoneCopied ? "is-copied" : ""}`} type="button" onClick={copyPhoneNumber} aria-label={phoneCopied ? "Номер телефону скопійовано" : "Скопіювати номер телефону"} title={phoneCopied ? "Скопійовано" : "Скопіювати номер"}>{phoneCopied ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" /></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="6" width="9" height="11" rx="1.5" /><path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7" /></svg>}</button></div>{copyError && <small className="text-muted" role="status">Не вдалося скопіювати. Виділіть номер і скопіюйте його вручну.</small>}</div></div>
                    <div className="contact-item"><span className="contact-icon" aria-hidden="true" title="Instagram">◎</span><div className="contact-item-content"><span>INSTAGRAM</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" title="Відкрити Instagram у новій вкладці">@pelustka.flowers ↗</a></div></div>
                    <div className="contact-item contact-hours"><span className="contact-icon" aria-hidden="true" title="Години роботи">◷</span><div className="contact-item-content"><span>ГРАФІК РОБОТИ</span><strong>Щодня</strong><p>09:00–20:00</p></div></div>
                  </div>
                </div>
                <div className="col-lg-5 offset-lg-1">
                  <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setFormSent(true) }}>
                    <h3>Залишити заявку</h3>
                    <p>Ми зателефонуємо та допоможемо з вибором.</p>
                    <label htmlFor="client-name">Ваше ім’я</label>
                    <input id="client-name" className="form-control" type="text" placeholder="Як до вас звертатися?" required />
                    <label htmlFor="client-phone">Номер телефону</label>
                    <input id="client-phone" className="form-control" type="tel" placeholder="+38 (___) ___ __ __" required />
                    <button className="btn btn-dark-green w-100" type="submit">Надіслати заявку <span>↗</span></button>
                    {formSent && <div className="form-success" role="status"><span className="form-success-icon" aria-hidden="true">✓</span><strong>Дякуємо за вашу заявку!</strong><span>Ми отримали ваш запит. Будь ласка, очікуйте на дзвінок від нашого флориста.</span></div>}
                    <small>Натискаючи кнопку, ви погоджуєтесь на зв’язок щодо вашого замовлення.</small>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <a className="navbar-brand brand-mark" href="#home">пелюстка<span>.</span></a>
          <p>Квіти для моментів, які хочеться пам’ятати.</p>
          <span>© 2025 Пелюстка. З любов’ю до квітів.</span>
        </div>
      </footer>

      <a
        className="btn btn-dark-green rounded-circle d-flex align-items-center justify-content-center"
        href="#home"
        aria-label="Повернутися на початок сторінки"
        title="На початок"
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          width: '48px',
          height: '48px',
          padding: 0,
          fontSize: '24px',
          lineHeight: 1,
          zIndex: 1000,
          boxShadow: '0 4px 14px rgba(38, 59, 48, .2)',
        }}
      >
        ↑
      </a>
    </>
  )
}

export default App
