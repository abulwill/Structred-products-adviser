import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#F4F1EA',
    padding: '48px 24px 80px',
  },
  container: {
    maxWidth: '860px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '56px',
  },
  eyebrow: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#8a7f6e',
    marginBottom: '16px',
  },
  title: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: 400,
    lineHeight: 1.05,
    color: '#1a1612',
    marginBottom: '16px',
  },
  subtitle: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '14px',
    color: '#6b6050',
    lineHeight: 1.7,
    maxWidth: '520px',
  },
  form: {
    backgroundColor: '#EDE9DF',
    border: '1px solid #D9D3C6',
    borderRadius: '4px',
    padding: '40px',
    marginBottom: '48px',
  },
  fieldGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '28px',
    marginBottom: '32px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#6b6050',
  },
  select: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '13px',
    color: '#1a1612',
    backgroundColor: '#F4F1EA',
    border: '1px solid #C8C1B4',
    borderRadius: '3px',
    padding: '10px 14px',
    appearance: 'none',
    cursor: 'pointer',
    outline: 'none',
  },
  input: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '13px',
    color: '#1a1612',
    backgroundColor: '#F4F1EA',
    border: '1px solid #C8C1B4',
    borderRadius: '3px',
    padding: '10px 14px',
    outline: 'none',
  },
  button: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '12px',
    fontWeight: 500,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: '#F4F1EA',
    backgroundColor: '#1a1612',
    border: 'none',
    borderRadius: '3px',
    padding: '14px 32px',
    cursor: 'pointer',
    transition: 'opacity 0.15s',
  },
  buttonDisabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
  },
  statusLine: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '12px',
    color: '#8a7f6e',
    marginTop: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: '#c8a96e',
    animation: 'pulse 1.4s ease-in-out infinite',
  },
  resultsHeader: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '28px',
    fontWeight: 400,
    color: '#1a1612',
    marginBottom: '32px',
    paddingBottom: '16px',
    borderBottom: '1px solid #D9D3C6',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#EDE9DF',
    border: '1px solid #D9D3C6',
    borderRadius: '4px',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  cardIndex: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '11px',
    color: '#8a7f6e',
    letterSpacing: '0.08em',
  },
  cardName: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '22px',
    fontWeight: 400,
    color: '#1a1612',
    lineHeight: 1.2,
  },
  cardSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  cardSectionLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '10px',
    fontWeight: 500,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#8a7f6e',
  },
  cardSectionValue: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '13px',
    color: '#1a1612',
    lineHeight: 1.6,
  },
  divider: {
    height: '1px',
    backgroundColor: '#D9D3C6',
    border: 'none',
    margin: 0,
  },
  suitabilityBadge: {
    display: 'inline-block',
    fontFamily: "'DM Mono', monospace",
    fontSize: '11px',
    fontWeight: 500,
    color: '#5c4a20',
    backgroundColor: '#e8dfc8',
    border: '1px solid #d4c9a8',
    borderRadius: '2px',
    padding: '4px 10px',
    letterSpacing: '0.06em',
  },
  error: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '13px',
    color: '#8b2020',
    backgroundColor: '#f5e8e8',
    border: '1px solid #dfc0c0',
    borderRadius: '3px',
    padding: '16px 20px',
    marginTop: '16px',
  },
}

const pulseKeyframes = `
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
`

function ProductCard({ product, index }) {
  return (
    <div style={styles.card}>
      <div>
        <div style={styles.cardIndex}>Product {String(index + 1).padStart(2, '0')}</div>
        <div style={styles.cardName}>{product.name}</div>
      </div>
      <hr style={styles.divider} />
      <div style={styles.cardSection}>
        <div style={styles.cardSectionLabel}>Overview</div>
        <div style={styles.cardSectionValue}>{product.explanation}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={styles.cardSection}>
          <div style={styles.cardSectionLabel}>Return Potential</div>
          <div style={styles.cardSectionValue}>{product.returnPotential}</div>
        </div>
        <div style={styles.cardSection}>
          <div style={styles.cardSectionLabel}>Key Risk</div>
          <div style={styles.cardSectionValue}>{product.keyRisk}</div>
        </div>
      </div>
      <div style={styles.cardSection}>
        <div style={styles.cardSectionLabel}>Suitability</div>
        <span style={styles.suitabilityBadge}>{product.suitabilityFit}</span>
      </div>
    </div>
  )
}

function parseProducts(text) {
  const products = []
  const blocks = text.split(/(?=PRODUCT\s*\d)/i).filter(Boolean)
  for (const block of blocks) {
    const name = block.match(/Name:\s*(.+)/i)?.[1]?.trim()
    const explanation = block.match(/Explanation:\s*([\s\S]+?)(?=Return Potential:|$)/i)?.[1]?.trim()
    const returnPotential = block.match(/Return Potential:\s*(.+)/i)?.[1]?.trim()
    const keyRisk = block.match(/Key Risk:\s*(.+)/i)?.[1]?.trim()
    const suitabilityFit = block.match(/Suitability Fit:\s*(.+)/i)?.[1]?.trim()
    if (name) products.push({ name, explanation, returnPotential, keyRisk, suitabilityFit })
  }
  return products
}

export default function App() {
  const [form, setForm] = useState({
    riskAppetite: 'medium',
    investmentHorizon: 'medium',
    capitalAmount: '',
    marketOutlook: 'neutral',
  })
  const [loading, setLoading] = useState(false)
  const [streamText, setStreamText] = useState('')
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(null)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setProducts(null)
    setStreamText('')

    const prompt = `You are a structured products advisor. Based on the investor profile below, recommend exactly 3 structured products.

Investor Profile:
- Risk Appetite: ${form.riskAppetite}
- Investment Horizon: ${form.investmentHorizon}-term
- Capital Amount: ${form.capitalAmount || 'not specified'}
- Market Outlook: ${form.marketOutlook}

For each product, provide the following in exactly this format:

PRODUCT 1
Name: [product name]
Explanation: [2-3 sentence explanation of what this product is and how it works]
Return Potential: [concise return potential description]
Key Risk: [the single most important risk]
Suitability Fit: [why this fits the investor profile in 8 words or fewer]

PRODUCT 2
Name: [product name]
Explanation: [2-3 sentence explanation]
Return Potential: [concise return potential]
Key Risk: [most important risk]
Suitability Fit: [fit in 8 words or fewer]

PRODUCT 3
Name: [product name]
Explanation: [2-3 sentence explanation]
Return Potential: [concise return potential]
Key Risk: [most important risk]
Suitability Fit: [fit in 8 words or fewer]

Be specific and professional. Tailor each recommendation to the investor's profile.`

    try {
      let fullText = ''
      const stream = await client.messages.stream({
        model: 'claude-opus-4-8',
        max_tokens: 1500,
        thinking: { type: 'adaptive' },
        messages: [{ role: 'user', content: prompt }],
      })

      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          fullText += event.delta.text
          setStreamText(fullText)
        }
      }

      const parsed = parseProducts(fullText)
      if (parsed.length > 0) {
        setProducts(parsed)
      } else {
        setProducts([{ name: 'Response', explanation: fullText, returnPotential: '—', keyRisk: '—', suitabilityFit: 'See explanation' }])
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Check your API key.')
    } finally {
      setLoading(false)
      setStreamText('')
    }
  }

  return (
    <>
      <style>{pulseKeyframes}</style>
      <div style={styles.app}>
        <div style={styles.container}>
          <header style={styles.header}>
            <div style={styles.eyebrow}>Structured Products Advisory</div>
            <h1 style={styles.title}>Find the right<br />product for you.</h1>
            <p style={styles.subtitle}>
              Enter your investor profile and receive three tailored structured product recommendations — each with clear risk and return analysis.
            </p>
          </header>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.fieldGrid}>
              <div style={styles.field}>
                <label style={styles.label}>Risk Appetite</label>
                <select
                  name="riskAppetite"
                  value={form.riskAppetite}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="low">Low — Capital preservation</option>
                  <option value="medium">Medium — Balanced growth</option>
                  <option value="high">High — Aggressive growth</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Investment Horizon</label>
                <select
                  name="investmentHorizon"
                  value={form.investmentHorizon}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="short">Short — Under 1 year</option>
                  <option value="medium">Medium — 1 to 5 years</option>
                  <option value="long">Long — Over 5 years</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Capital Amount (USD)</label>
                <input
                  type="text"
                  name="capitalAmount"
                  value={form.capitalAmount}
                  onChange={handleChange}
                  placeholder="e.g. 250,000"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Market Outlook</label>
                <select
                  name="marketOutlook"
                  value={form.marketOutlook}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="bullish">Bullish — Expecting gains</option>
                  <option value="neutral">Neutral — Uncertain direction</option>
                  <option value="bearish">Bearish — Expecting decline</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }}
              disabled={loading}
            >
              {loading ? 'Analysing…' : 'Get Recommendations →'}
            </button>

            {loading && (
              <div style={styles.statusLine}>
                <span style={styles.dot} />
                Consulting advisor…
              </div>
            )}

            {error && <div style={styles.error}>{error}</div>}
          </form>

          {products && (
            <section>
              <h2 style={styles.resultsHeader}>Your Recommendations</h2>
              <div style={styles.cardsGrid}>
                {products.map((product, i) => (
                  <ProductCard key={i} product={product} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
