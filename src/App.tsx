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
                <div className="real-bouquet-scene">
                  <img
                    className="real-bouquet-photo"
                    src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1400&q=90"
                    alt="Великий пишний букет рожевих і кремових квітів у флористичному пакуванні"
                    loading="lazy"
                  />
                  <span className="photo-petal petal-a" aria-hidden="true">✿</span>
                  <span className="photo-petal petal-b" aria-hidden="true">✿</span>
                  <span className="photo-petal petal-c" aria-hidden="true">✧</span>
                </div>          </svg>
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
