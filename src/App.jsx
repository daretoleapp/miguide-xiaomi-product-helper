import { useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    name: 'Xiaomi 14T Pro',
    type: 'phone',
    price: 'Flagship',
    tags: ['camera', 'photo', 'photos', 'gaming', 'performance', 'game', 'kamera'],
    battery: 'All-day battery with fast charging',
    bestFor: 'Photos, gaming, and daily performance',
    pitch: 'Leica-style camera system, fast charging, and a bright display for creators.',
    pitchId: 'Cocok untuk foto, gaming, dan penggunaan harian yang butuh performa tinggi.',
  },
  {
    name: 'Redmi Note 13 Pro+',
    type: 'phone',
    price: 'Mid-range',
    tags: ['battery', 'value', 'camera', 'budget', 'mid-range', 'murah', 'hemat'],
    battery: 'Large battery with quick top-up',
    bestFor: 'Balanced phone at a practical price',
    pitch: 'A balanced pick with strong battery life, sharp camera, and premium feel.',
    pitchId: 'Pilihan seimbang untuk baterai awet, kamera bagus, dan harga lebih masuk akal.',
  },
  {
    name: 'Xiaomi Pad 6',
    type: 'tablet',
    price: 'Productivity',
    tags: ['study', 'school', 'class', 'classes', 'work', 'tablet', 'entertainment', 'belajar'],
    battery: 'Built for long study and streaming sessions',
    bestFor: 'Study, notes, video calls, and streaming',
    pitch: 'Great for notes, video calls, split-screen work, and streaming.',
    pitchId: 'Pas untuk belajar, catatan, video call, multitasking, dan hiburan.',
  },
  {
    name: 'Mi Smart Air Purifier 4',
    type: 'home',
    price: 'Home care',
    tags: ['air', 'health', 'bedroom', 'sleep', 'quality', 'udara', 'kamar'],
    battery: 'Plug-in home device',
    bestFor: 'Cleaner air in bedrooms and small rooms',
    pitch: 'Recommended for cleaner air, sleep comfort, and app-based automation.',
    pitchId: 'Berguna untuk kualitas udara kamar, tidur lebih nyaman, dan kontrol lewat aplikasi.',
  },
  {
    name: 'Xiaomi Robot Vacuum S10',
    type: 'home',
    price: 'Automation',
    tags: ['cleaning', 'automation', 'pets', 'home', 'smart home', 'rumah', 'bersih'],
    battery: 'Self-charging cleaning dock support',
    bestFor: 'Daily cleaning automation',
    pitch: 'Automates daily cleaning with smart mapping and scheduled routines.',
    pitchId: 'Membantu bersih-bersih harian dengan mapping pintar dan jadwal otomatis.',
  },
]

const copy = {
  en: {
    nav: 'Xiaomi Global',
    eyebrow: 'Product helper concept',
    title: 'Choose a Xiaomi device without reading endless specs.',
    intro: 'MiGuide turns everyday needs into simple product suggestions for phones, tablets, and smart home devices.',
    cta: 'Try example',
    built: 'Built with React and local recommendation rules',
    exampleNeed: 'Example need',
    exampleStrong: 'Photos + Gaming + Daily use',
    exampleSmall: 'Suggested match: Xiaomi 14T Pro',
    productList: 'Product list',
    curated: 'Curated Xiaomi picks',
    chatHelper: 'Chat helper',
    online: 'Online',
    placeholder: 'Example: I need a mid-range phone for photos',
    send: 'Send',
    compare: 'Compare products',
    compareText: 'Quickly compare the suggested devices by use case, category, and battery profile.',
    greeting: 'Hi, tell me what you need the device for. I can suggest a Xiaomi product and explain why it fits.',
    recommendation: 'My recommendation is',
    alternative: 'If you want an alternative, compare it with',
    prompts: [
      'I need a phone for gaming and photos',
      'I want to start a simple smart home setup',
      'What is good for online classes?',
      'I need something for better bedroom air quality',
    ],
  },
  id: {
    nav: 'Xiaomi Global',
    eyebrow: 'Konsep product helper',
    title: 'Pilih device Xiaomi tanpa baca spesifikasi terlalu panjang.',
    intro: 'MiGuide mengubah kebutuhan sehari-hari jadi rekomendasi produk yang sederhana untuk phone, tablet, dan smart home.',
    cta: 'Coba contoh',
    built: 'Dibuat dengan React dan aturan rekomendasi lokal',
    exampleNeed: 'Contoh kebutuhan',
    exampleStrong: 'Foto + Gaming + Harian',
    exampleSmall: 'Saran produk: Xiaomi 14T Pro',
    productList: 'Daftar produk',
    curated: 'Pilihan Xiaomi',
    chatHelper: 'Chat bantuan',
    online: 'Online',
    placeholder: 'Contoh: saya butuh HP mid-range untuk foto',
    send: 'Kirim',
    compare: 'Bandingkan produk',
    compareText: 'Bandingkan produk berdasarkan kebutuhan, kategori, dan profil baterai.',
    greeting: 'Halo, tulis kebutuhan kamu. Saya bisa bantu sarankan produk Xiaomi dan alasan singkatnya.',
    recommendation: 'Rekomendasi saya adalah',
    alternative: 'Kalau mau alternatif, bandingkan juga dengan',
    prompts: [
      'Saya butuh HP untuk gaming dan foto',
      'Saya mau mulai setup smart home sederhana',
      'Apa yang cocok untuk kelas online?',
      'Saya butuh alat untuk kualitas udara kamar',
    ],
  },
}

function scoreProduct(product, query) {
  const text = query.toLowerCase()
  return product.tags.reduce((score, tag) => score + (text.includes(tag) ? 2 : 0), 0)
    + (text.includes(product.type) ? 1 : 0)
    + (text.includes(product.name.toLowerCase().split(' ')[0]) ? 1 : 0)
}

function createReply(query, language) {
  const ranked = products
    .map((product) => ({ ...product, score: scoreProduct(product, query) }))
    .sort((a, b) => b.score - a.score)

  const pick = ranked[0].score > 0 ? ranked[0] : products[1]
  const runnerUp = ranked.find((product) => product.name !== pick.name) || products[0]
  const text = language === 'id'
    ? `${copy.id.recommendation} ${pick.name}. ${pick.pitchId} ${copy.id.alternative} ${runnerUp.name}.`
    : `${copy.en.recommendation} ${pick.name}. ${pick.pitch} ${copy.en.alternative} ${runnerUp.name}.`

  return { role: 'assistant', text, product: pick }
}

function App() {
  const [language, setLanguage] = useState('en')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ role: 'assistant', text: copy.en.greeting, product: products[0] }])
  const text = copy[language]
  const featured = useMemo(() => products.slice(0, 3), [])
  const compareItems = useMemo(() => [products[0], products[1], products[3]], [])

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage)
    setMessages([{ role: 'assistant', text: copy[nextLanguage].greeting, product: products[0] }])
  }

  function sendMessage(textValue = input) {
    const query = textValue.trim()
    if (!query) return
    setMessages((current) => [...current, { role: 'user', text: query }, createReply(query, language)])
    setInput('')
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <nav className="nav-bar" aria-label="Main navigation">
          <span className="brand-mark">MiGuide</span>
          <div className="nav-actions">
            <div className="language-toggle" aria-label="Language selector">
              <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>EN</button>
              <button type="button" className={language === 'id' ? 'active' : ''} onClick={() => changeLanguage('id')}>ID</button>
            </div>
            <a href="https://www.mi.com/global/" target="_blank" rel="noreferrer">{text.nav}</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{text.eyebrow}</p>
            <h1>{text.title}</h1>
            <p className="hero-text">{text.intro}</p>
            <div className="hero-actions">
              <button type="button" onClick={() => sendMessage(text.prompts[0])}>{text.cta}</button>
              <span>{text.built}</span>
            </div>
          </div>

          <div className="signal-card" aria-label="Recommendation preview">
            <span className="orb" />
            <p>{text.exampleNeed}</p>
            <strong>{text.exampleStrong}</strong>
            <small>{text.exampleSmall}</small>
          </div>
        </div>
      </section>

      <section className="workspace">
        <aside className="catalog-panel">
          <p className="section-kicker">{text.productList}</p>
          <h2>{text.curated}</h2>
          <div className="product-list">
            {featured.map((product) => (
              <article key={product.name} className="product-card">
                <div>
                  <span>{product.type}</span>
                  <h3>{product.name}</h3>
                </div>
                <p>{language === 'id' ? product.pitchId : product.pitch}</p>
              </article>
            ))}
          </div>
        </aside>

        <section className="chat-panel" aria-label="Product helper chat">
          <div className="chat-header">
            <div>
              <p className="section-kicker">{text.chatHelper}</p>
              <h2>MiGuide</h2>
            </div>
            <span className="status-pill">{text.online}</span>
          </div>

          <div className="message-list">
            {messages.map((message, index) => (
              <article className={`message ${message.role}`} key={`${message.role}-${index}`}>
                <p>{message.text}</p>
                {message.product && (
                  <div className="recommendation-chip">
                    <span>{message.product.name}</span>
                    <small>{message.product.price}</small>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="prompt-row">
            {text.prompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>
            ))}
          </div>

          <form className="composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
            <input
              aria-label="Ask MiGuide"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={text.placeholder}
            />
            <button type="submit">{text.send}</button>
          </form>
        </section>
      </section>

      <section className="compare-panel">
        <div>
          <p className="section-kicker">{text.compare}</p>
          <h2>{text.compare}</h2>
          <p>{text.compareText}</p>
        </div>
        <div className="compare-grid">
          {compareItems.map((product) => (
            <article key={product.name}>
              <span>{product.price}</span>
              <h3>{product.name}</h3>
              <p>{product.bestFor}</p>
              <small>{product.battery}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
