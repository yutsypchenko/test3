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

  const closeMenu = () => setMenuOpen(false)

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
                <svg className="animated-bouquet" viewBox="0 0 620 510" role="img" aria-label="Великий рожево-кремовий букет із троянд, ромашок і зеленого листя">
                  <defs>
                    <linearGradient id="paperShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4e8d9"/><stop offset="1" stopColor="#d9c4ad"/></linearGradient>
                    <linearGradient id="stemShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#789276"/><stop offset="1" stopColor="#34543e"/></linearGradient>
                  </defs>
                  <g className="bouquet-leaves" fill="#66816a" stroke="#49664f" strokeWidth="2">
                    <path d="M302 390 Q160 280 126 165 Q250 205 302 390Z"/>
                    <path d="M306 390 Q410 250 490 170 Q475 300 306 390Z"/>
                    <path d="M300 390 Q205 315 190 225 Q285 260 300 390Z" fill="#8da184"/>
                    <path d="M310 390 Q390 315 430 235 Q430 330 310 390Z" fill="#82977a"/>
                    <path d="M298 390 Q260 270 285 160 Q345 260 298 390Z" fill="#789276"/>
                  </g>
                  <g fill="none" stroke="url(#stemShade)" strokeWidth="8" strokeLinecap="round">
                    <path d="M305 420 Q205 275 175 130"/><path d="M310 420 Q405 280 450 140"/><path d="M305 420 Q255 260 270 95"/><path d="M312 420 Q350 260 355 115"/><path d="M308 420 Q310 280 315 185"/>
                  </g>
                  <g className="bouquet-flower flower-back-left" transform="translate(174 128)">
                    <g fill="#e9aeb0"><ellipse cy="-28" rx="19" ry="31"/><ellipse cy="-28" rx="19" ry="31" transform="rotate(60)"/><ellipse cy="-28" rx="19" ry="31" transform="rotate(120)"/><ellipse cy="-28" rx="19" ry="31" transform="rotate(180)"/><ellipse cy="-28" rx="19" ry="31" transform="rotate(240)"/><ellipse cy="-28" rx="19" ry="31" transform="rotate(300)"/></g><circle r="17" fill="#d58b78"/><circle r="8" fill="#f3d9a5"/>
                  </g>
                  <g className="bouquet-flower flower-back-right" transform="translate(450 140)">
                    <g fill="#f4d9c9"><ellipse cy="-27" rx="18" ry="29"/><ellipse cy="-27" rx="18" ry="29" transform="rotate(60)"/><ellipse cy="-27" rx="18" ry="29" transform="rotate(120)"/><ellipse cy="-27" rx="18" ry="29" transform="rotate(180)"/><ellipse cy="-27" rx="18" ry="29" transform="rotate(240)"/><ellipse cy="-27" rx="18" ry="29" transform="rotate(300)"/></g><circle r="16" fill="#dba47e"/><circle r="7" fill="#f7e9b9"/>
                  </g>
                  <g className="bouquet-flower flower-center" transform="translate(310 100)">
                    <g fill="#f3c6c4"><ellipse cy="-34" rx="22" ry="37"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(45)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(90)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(135)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(180)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(225)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(270)"/><ellipse cy="-34" rx="22" ry="37" transform="rotate(315)"/></g><circle r="20" fill="#c77d72"/><circle r="10" fill="#f3d49a"/>
                  </g>
                  <g className="bouquet-flower flower-front-left" transform="translate(235 205)">
                    <g fill="#fff0df"><ellipse cy="-25" rx="15" ry="27"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(45)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(90)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(135)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(180)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(225)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(270)"/><ellipse cy="-25" rx="15" ry="27" transform="rotate(315)"/></g><circle r="13" fill="#dcae65"/>
                  </g>
                  <g className="bouquet-flower flower-front-right" transform="translate(390 210)">
                    <g fill="#dca0a4"><ellipse cy="-27" rx="18" ry="30"/><ellipse cy="-27" rx="18" ry="30" transform="rotate(60)"/><ellipse cy="-27" rx="18" ry="30" transform="rotate(120)"/><ellipse cy="-27" rx="18" ry="30" transform="rotate(180)"/><ellipse cy="-27" rx="18" ry="30" transform="rotate(240)"/><ellipse cy="-27" rx="18" ry="30" transform="rotate(300)"/></g><circle r="15" fill="#c47b70"/><circle r="7" fill="#f5d69c"/>
                  </g>
                  <g className="bouquet-paper">
                    <path d="M145 260 Q305 335 475 260 L395 465 Q310 500 225 465Z" fill="url(#paperShade)" stroke="#c9b49d" strokeWidth="2"/>
                    <path d="M145 260 Q300 390 475 260 L405 350 Q305 410 215 350Z" fill="#f8eee2" opacity=".8"/>
                    <path d="M225 465 Q310 490 395 465 L365 485 Q310 510 255 485Z" fill="#d1b99e"/>
                  </g>
                  <g className="bouquet-ribbon" fill="none" stroke="#bd8174" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M270 385 Q220 350 205 395 Q220 435 290 405"/><path d="M350 385 Q400 350 415 395 Q400 435 330 405"/><path d="M310 390 L310 445"/>
                  </g>
                  <path d="M310 395 Q275 365 265 395 Q270 425 310 410 Q350 425 355 395 Q345 365 310 395Z" fill="#c98c7e"/>
                </svg>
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

        <section className="perks-section section-space">
          <div className="container">
            <div className="text-center perks-heading"><p className="eyebrow">НАШ ПІДХІД</p><h2>Турбота у <em>кожній деталі</em></h2></div>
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
                    <div><span>ТЕЛЕФОН</span><a href="tel:+380671234567">+38 (067) 123 45 67</a></div>
                    <div><span>INSTAGRAM</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">@pelustka.flowers ↗</a></div>
                    <div><span>ГРАФІК</span><p>Щодня · 09:00–20:00</p></div>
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
                    {formSent && <div className="form-success" role="status">Дякуємо! Демонстраційну заявку сформовано. Зв’яжіться з нами телефоном.</div>}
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
    </>
  )
}

export default App
