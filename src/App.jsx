import { useEffect, useMemo, useState } from 'react'
import { products } from './data/products.js'
import { locales } from './data/locales.js'
import { pickRecommendation } from './data/recommend.js'
import './App.css'

const LANG_KEY = 'miguide-lang'

function useLanguage() {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return window.localStorage.getItem(LANG_KEY) || 'en'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_KEY, lang)
    }
  }, [lang])

  return [lang, setLang]
}

function buildAssistantMessage(t, lang, query) {
  const { pick, runnerUp } = pickRecommendation(products, query)
  const localized = {
    pick: { ...pick, pitch: pick.pitch[lang] },
    runnerUp: { ...runnerUp, pitch: runnerUp.pitch[lang] },
  }
  return {
    role: 'assistant',
    text: t.chat.reply(localized),
    productId: pick.id,
  }
}

function ProductCard({ product, t, lang, compareIds, onToggleCompare }) {
  const inCompare = compareIds.includes(product.id)
  const slotsFull = compareIds.length >= 2 && !inCompare
  return (
    <article className="product-card">
      <div>
        <span>{product.type}</span>
        <h3>{product.name}</h3>
      </div>
      <p>{product.pitch[lang]}</p>
      <button
        type="button"
        className={`compare-toggle ${inCompare ? 'active' : ''}`}
        onClick={() => onToggleCompare(product.id)}
        disabled={slotsFull}
      >
        {slotsFull
          ? t.catalog.compareFull
          : inCompare
            ? t.catalog.removeCompare
            : t.catalog.addCompare}
      </button>
    </article>
  )
}

function CompareTable({ ids, t, lang, onRemove, onReset }) {
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  const specKeys = Array.from(
    new Set(items.flatMap((p) => Object.keys(p.specs))),
  )

  return (
    <section className="compare-panel" aria-label="Compare">
      <header className="compare-header">
        <div>
          <p className="section-kicker">{t.compare.kicker}</p>
          <h2>{t.compare.title}</h2>
        </div>
        {items.length > 0 && (
          <button type="button" className="ghost-button" onClick={onReset}>
            {t.compare.reset}
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <p className="compare-empty">{t.compare.empty}</p>
      ) : (
        <div className="compare-grid">
          {[0, 1].map((slot) => {
            const product = items[slot]
            if (!product) {
              return (
                <div key={slot} className="compare-slot empty">
                  <p className="section-kicker">{t.compare.slot(slot + 1)}</p>
                  <p>{t.compare.empty}</p>
                </div>
              )
            }
            return (
              <div key={product.id} className="compare-slot">
                <header>
                  <p className="section-kicker">{t.compare.slot(slot + 1)}</p>
                  <h3>{product.name}</h3>
                  <span>{product.price[lang]}</span>
                  <button
                    type="button"
                    className="ghost-button"
                    onClick={() => onRemove(product.id)}
                  >
                    {t.compare.remove}
                  </button>
                </header>
                <p>{product.pitch[lang]}</p>
                <dl>
                  {specKeys.map((key) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{product.specs[key] || '—'}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

function App() {
  const [lang, setLang] = useLanguage()
  const t = locales[lang]

  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(() => [
    {
      role: 'assistant',
      text: locales.en.chat.hello,
      productId: products[0].id,
    },
  ])
  const [compareIds, setCompareIds] = useState([])

  // Replace the very first greeting when language changes if no chat happened yet
  useEffect(() => {
    setMessages((current) => {
      const onlyGreeting = current.length === 1 && current[0].role === 'assistant'
      if (!onlyGreeting) return current
      return [{ role: 'assistant', text: t.chat.hello, productId: products[0].id }]
    })
  }, [lang, t.chat.hello])

  const featured = useMemo(() => products.slice(0, 4), [])

  function sendMessage(text = input) {
    const query = text.trim()
    if (!query) return
    setMessages((current) => [
      ...current,
      { role: 'user', text: query },
      buildAssistantMessage(t, lang, query),
    ])
    setInput('')
  }

  function toggleCompare(id) {
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((x) => x !== id)
      if (current.length >= 2) return current
      return [...current, id]
    })
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <nav className="nav-bar" aria-label="Main navigation">
          <span className="brand-mark">{t.nav.brand}</span>
          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language">
              {Object.values(locales).map((entry) => (
                <button
                  key={entry.code}
                  type="button"
                  className={lang === entry.code ? 'active' : ''}
                  onClick={() => setLang(entry.code)}
                >
                  {entry.label}
                </button>
              ))}
            </div>
            <a href="https://www.mi.com/global/" target="_blank" rel="noreferrer">
              {t.nav.external}
            </a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="hero-text">{t.hero.desc}</p>
            <div className="hero-actions">
              <button type="button" onClick={() => sendMessage(t.hero.seedQuery)}>
                {t.hero.cta}
              </button>
              <span>{t.hero.note}</span>
            </div>
          </div>

          <div className="signal-card" aria-label="Recommendation preview">
            <span className="orb" />
            <p>{t.signal.label}</p>
            <strong>{t.signal.value}</strong>
            <small>{t.signal.hint}: Xiaomi 14T Pro</small>
          </div>
        </div>
      </section>

      <section className="workspace">
        <aside className="catalog-panel">
          <p className="section-kicker">{t.catalog.kicker}</p>
          <h2>{t.catalog.title}</h2>
          <div className="product-list">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                t={t}
                lang={lang}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            ))}
          </div>
        </aside>

        <section className="chat-panel" aria-label="Product helper chat">
          <div className="chat-header">
            <div>
              <p className="section-kicker">{t.chat.kicker}</p>
              <h2>{t.chat.title}</h2>
            </div>
            <span className="status-pill">{t.chat.status}</span>
          </div>

          <div className="message-list">
            {messages.map((message, index) => {
              const product = message.productId
                ? products.find((p) => p.id === message.productId)
                : null
              return (
                <article className={`message ${message.role}`} key={`${message.role}-${index}`}>
                  <p>{message.text}</p>
                  {product && (
                    <div className="recommendation-chip">
                      <span>{product.name}</span>
                      <small>{product.price[lang]}</small>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <div className="prompt-row">
            {t.prompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="composer"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage()
            }}
          >
            <input
              aria-label={t.chat.placeholder}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t.chat.placeholder}
            />
            <button type="submit">{t.chat.send}</button>
          </form>
        </section>
      </section>

      <CompareTable
        ids={compareIds}
        t={t}
        lang={lang}
        onRemove={(id) => setCompareIds((current) => current.filter((x) => x !== id))}
        onReset={() => setCompareIds([])}
      />

      <footer className="page-footer">{t.footer}</footer>
    </main>
  )
}

export default App
