import { useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    name: 'Xiaomi 14T Pro',
    type: 'phone',
    price: 'Flagship',
    tags: ['camera', 'gaming', 'performance'],
    pitch: 'Leica-style camera system, fast charging, and a bright display for creators.',
  },
  {
    name: 'Redmi Note 13 Pro+',
    type: 'phone',
    price: 'Mid-range',
    tags: ['battery', 'value', 'camera'],
    pitch: 'A balanced pick with strong battery life, sharp camera, and premium feel.',
  },
  {
    name: 'Xiaomi Pad 6',
    type: 'tablet',
    price: 'Productivity',
    tags: ['study', 'work', 'entertainment'],
    pitch: 'Great for notes, video calls, split-screen work, and streaming.',
  },
  {
    name: 'Mi Smart Air Purifier 4',
    type: 'home',
    price: 'Home care',
    tags: ['air', 'health', 'bedroom'],
    pitch: 'Recommended for cleaner air, sleep comfort, and app-based automation.',
  },
  {
    name: 'Xiaomi Robot Vacuum S10',
    type: 'home',
    price: 'Automation',
    tags: ['cleaning', 'automation', 'pets'],
    pitch: 'Automates daily cleaning with smart mapping and scheduled routines.',
  },
]

const quickPrompts = [
  'I need a phone for gaming and photos',
  'I want to start a simple smart home setup',
  'What is good for online classes?',
  'I need something for better bedroom air quality',
]

function scoreProduct(product, query) {
  const text = query.toLowerCase()
  return product.tags.reduce((score, tag) => score + (text.includes(tag) ? 2 : 0), 0)
    + (text.includes(product.type) ? 1 : 0)
    + (text.includes(product.name.toLowerCase().split(' ')[0]) ? 1 : 0)
}

function createReply(query) {
  const ranked = products
    .map((product) => ({ ...product, score: scoreProduct(product, query) }))
    .sort((a, b) => b.score - a.score)

  const pick = ranked[0].score > 0 ? ranked[0] : products[1]
  const runnerUp = ranked.find((product) => product.name !== pick.name) || products[0]

  return {
    role: 'assistant',
    text: `My recommendation is ${pick.name}. ${pick.pitch} If you want an alternative, compare it with ${runnerUp.name}.`,
    product: pick,
  }
}

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi, tell me what you need the device for. I can suggest a Xiaomi product and explain why it fits.',
      product: products[0],
    },
  ])

  const featured = useMemo(() => products.slice(0, 3), [])

  function sendMessage(text = input) {
    const query = text.trim()
    if (!query) return

    setMessages((current) => [
      ...current,
      { role: 'user', text: query },
      createReply(query),
    ])
    setInput('')
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <nav className="nav-bar" aria-label="Main navigation">
          <span className="brand-mark">MiGuide</span>
          <a href="https://www.mi.com/global/" target="_blank" rel="noreferrer">Xiaomi Global</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Product helper concept</p>
            <h1>Choose a Xiaomi device without reading endless specs.</h1>
            <p className="hero-text">
              MiGuide turns everyday needs into simple product suggestions for phones,
              tablets, and smart home devices.
            </p>
            <div className="hero-actions">
              <button type="button" onClick={() => sendMessage('Recommend a phone for photos and gaming')}>Try example</button>
              <span>Built with React and local recommendation rules</span>
            </div>
          </div>

          <div className="signal-card" aria-label="Recommendation preview">
            <span className="orb" />
            <p>Example need</p>
            <strong>Photos + Gaming + Daily use</strong>
            <small>Suggested match: Xiaomi 14T Pro</small>
          </div>
        </div>
      </section>

      <section className="workspace">
        <aside className="catalog-panel">
          <p className="section-kicker">Product list</p>
          <h2>Curated Xiaomi picks</h2>
          <div className="product-list">
            {featured.map((product) => (
              <article key={product.name} className="product-card">
                <div>
                  <span>{product.type}</span>
                  <h3>{product.name}</h3>
                </div>
                <p>{product.pitch}</p>
              </article>
            ))}
          </div>
        </aside>

        <section className="chat-panel" aria-label="Product helper chat">
          <div className="chat-header">
            <div>
              <p className="section-kicker">Chat helper</p>
              <h2>MiGuide</h2>
            </div>
            <span className="status-pill">Online</span>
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
            {quickPrompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>
            ))}
          </div>

          <form className="composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
            <input
              aria-label="Ask MiGuide AI"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Example: I need a mid-range phone for photos"
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </section>
    </main>
  )
}

export default App
