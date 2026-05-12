import { useState, useMemo, createContext, useContext, useEffect } from 'react'
import { Routes, Route, useNavigate, Link } from 'react-router-dom'

/* ============================================================ */
/* Shared store — brand-side config flows into creator preview   */
/* ============================================================ */

const STORAGE_KEY = 'dibs-prototype-config-v1'

const DEFAULT_CONFIG = {
  brand: {
    name: 'Drops Kitchen',
    subtitle: 'Local restaurant collab',
    accent: '#F0D4A1',
  },
  gift: {
    headline: 'Complimentary meal for you',
    placeName: 'Adobe Grid Market Eatery',
    address: '1142 Mission St, San Francisco, CA',
  },
  todo: {
    instructions: [
      'Check out the place — make sure it works for you',
      'Email Jeff at Drops Kitchen to set up your visit',
    ],
    contactName: 'Jeff',
    contactEmail: 'jeff@dropskitchen.co',
    contactRole: 'Owner',
  },
}

const ConfigCtx = createContext(null)

function ConfigProvider({ children }) {
  const [config, setConfig] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) return { ...DEFAULT_CONFIG, ...JSON.parse(raw) }
    } catch { /* ignore */ }
    return DEFAULT_CONFIG
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
  }, [config])

  const value = useMemo(() => ({ config, setConfig }), [config])
  return <ConfigCtx.Provider value={value}>{children}</ConfigCtx.Provider>
}

function useConfig() {
  return useContext(ConfigCtx)
}

/* ============================================================ */
/* Tiny inline icons                                              */
/* ============================================================ */

const Icon = {
  Pin: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 14.5s5-4.5 5-8.5a5 5 0 10-10 0c0 4 5 8.5 5 8.5z" stroke="currentColor" strokeWidth="1.4"/>
      <circle cx="8" cy="6" r="1.8" fill="currentColor"/>
    </svg>
  ),
  Note: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2.5" y="2" width="11" height="12" rx="2" stroke="currentColor" strokeWidth="1.3"/>
      <line x1="5" y1="5.5" x2="11" y2="5.5" stroke="currentColor" strokeWidth="1.3"/>
      <line x1="5" y1="8" x2="11" y2="8" stroke="currentColor" strokeWidth="1.3"/>
      <line x1="5" y1="10.5" x2="9" y2="10.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  ArrowRight: ({ size = 12 }) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M3 6h6m0 0L6 3m3 3L6 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: ({ size = 12 }) => (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M2.5 6.2L5 8.5l4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Mail: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="3.5" width="12" height="9" rx="1.6" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2.5 4.5L8 9l5.5-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
}

/* ============================================================ */
/* Mobile chrome (status bar, nav, tabs)                          */
/* ============================================================ */

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="icons">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
          <rect x="0" y="6" width="3" height="5" rx="0.5" fill="currentColor"/>
          <rect x="4.3" y="4" width="3" height="7" rx="0.5" fill="currentColor"/>
          <rect x="8.6" y="2" width="3" height="9" rx="0.5" fill="currentColor"/>
          <rect x="12.9" y="0" width="3" height="11" rx="0.5" fill="currentColor"/>
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 1C4.5 1 2 3 0.7 4.5l1.5 1.6C3.3 4.9 5.3 3.4 7.5 3.4s4.2 1.5 5.3 2.7l1.5-1.6C13 3 10.5 1 7.5 1zM7.5 5.4c-1.5 0-2.8 0.6-3.6 1.4l1.5 1.6c0.5-0.5 1.3-0.8 2.1-0.8s1.6 0.3 2.1 0.8l1.5-1.6C10.3 6 9 5.4 7.5 5.4zM7.5 8.6c-0.6 0-1.1 0.2-1.5 0.5L7.5 11l1.5-1.9c-0.4-0.3-0.9-0.5-1.5-0.5z" fill="currentColor"/>
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
          <rect x="0.5" y="0.5" width="20" height="10" rx="2.5" stroke="currentColor" fill="none"/>
          <rect x="2" y="2" width="17" height="7" rx="1.2" fill="currentColor"/>
          <rect x="21.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor"/>
        </svg>
      </div>
    </div>
  )
}

function BrandNavBar({ onBack, brand }) {
  const initials = brand.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <div className="app-nav">
      <button className="back" onClick={onBack} aria-label="back">‹</button>
      <div className="brand-avatar" style={{ background: brand.accent || '#F0D4A1' }}>
        {initials}
      </div>
      <div className="brand-text">
        <div className="name">{brand.name}</div>
        <div className="sub">{brand.subtitle}</div>
      </div>
    </div>
  )
}

function StepTabs({ current }) {
  const tabs = ['Visit', 'Plan', 'Post', 'Publish']
  return (
    <div className="step-tabs">
      {tabs.map((t, i) => (
        <div key={t} className={`step-tab ${i === current ? 'active' : ''}`}>{t}</div>
      ))}
    </div>
  )
}

/* ============================================================ */
/* Reusable Dibs Card (the "What you get" card)                  */
/* ============================================================ */

function DibsCard({ gift }) {
  return (
    <div className="dibs-card">
      <div className="dibs-card-inner">
        <div className="dibs-logo">
          <span className="logo-mark">D</span>
          Dibs
        </div>
        <div className="gift-line">A gift for you</div>
        <div className="gift-text">{gift.headline}</div>
        <div className="address-row">
          <span className="pin"><Icon.Pin size={16} /></span>
          <div className="address-text">
            <div className="place">{gift.placeName}</div>
            <div>{gift.address}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================ */
/* LANDING                                                       */
/* ============================================================ */

function Landing() {
  return (
    <div className="landing">
      <h1>Dibs prototype</h1>
      <p className="sub">
        Reworked Dibs experience: a reusable "card + conditions" format that swaps the
        gift-card-and-shipping flow for a check-it-out, visit, and post flow for local
        collabs. Whatever the brand sets up here flows live into the creator preview.
      </p>
      <div className="landing-grid">
        <div className="landing-card">
          <span className="badge">Brand portal</span>
          <h2>Brand side</h2>
          <p>Set up what the creator gets and what they need to do. Pre-filled with sensible defaults — needed for tomorrow's send.</p>
          <div className="links">
            <Link to="/brand/setup">
              <span>Set up the Dibs offer</span>
              <Icon.ArrowRight />
            </Link>
          </div>
        </div>
        <div className="landing-card">
          <span className="badge">Creator app</span>
          <h2>Creator side</h2>
          <p>Walks the creator from accepting the brief → visiting the place → posting.</p>
          <div className="links">
            <Link to="/creator/brief">
              <span>1. Campaign brief (Accept & Commit)</span>
              <Icon.ArrowRight />
            </Link>
            <Link to="/creator/visit">
              <span>2. Your Dibs is ready</span>
              <Icon.ArrowRight />
            </Link>
            <Link to="/creator/plan">
              <span>3. Plan your visit</span>
              <Icon.ArrowRight />
            </Link>
            <Link to="/creator/enjoy">
              <span>4. Enjoy your meal</span>
              <Icon.ArrowRight />
            </Link>
            <Link to="/creator/post">
              <span>5. Post</span>
              <Icon.ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================ */
/* Creator: shared phone shell                                    */
/* ============================================================ */

function PhoneShell({ children, tabIndex = 0, onBack, brand }) {
  return (
    <div className="phone">
      <StatusBar />
      <BrandNavBar onBack={onBack} brand={brand} />
      <StepTabs current={tabIndex} />
      {children}
    </div>
  )
}

function StageWrap({ label, backTo = '/', children }) {
  const nav = useNavigate()
  return (
    <div className="mobile-stage">
      <div className="stage-header">
        <button className="stage-back" onClick={() => nav(backTo)}>← Back to index</button>
        <span className="stage-tag">{label}</span>
      </div>
      {children}
    </div>
  )
}

/* ============================================================ */
/* Creator Page 1: Campaign Brief (Accept & Commit)              */
/* ============================================================ */

function CreatorBrief() {
  const nav = useNavigate()
  const { config } = useConfig()
  return (
    <StageWrap label="Creator · Campaign brief">
      <PhoneShell brand={config.brand} tabIndex={-1} onBack={() => nav('/')}>
        <div className="scroll-body">
          <div className="section-head">
            <h1>Campaign brief</h1>
            <p>A quick read so you know exactly what you're committing to.</p>
          </div>

          {/* What you get */}
          <div className="brief-section-card">
            <div className="section-label">
              <span className="dot">1</span>
              What you get
            </div>
            <DibsCard gift={config.gift} />
          </div>

          {/* What you need to do */}
          <div className="brief-section-card">
            <div className="section-label">
              <span className="dot">2</span>
              What you need to do
            </div>
            <ol className="condition-list">
              {config.todo.instructions.map((text, i) => (
                <li key={i} className="condition-item">
                  <span className="num">{i + 1}</span>
                  <span className="text">{text}</span>
                </li>
              ))}
              <li className="condition-item">
                <span className="num">{config.todo.instructions.length + 1}</span>
                <span className="text">
                  Visit <span className="em">{config.gift.placeName}</span> and enjoy your meal
                </span>
              </li>
              <li className="condition-item">
                <span className="num">{config.todo.instructions.length + 2}</span>
                <span className="text">Post about your visit on your primary platform</span>
              </li>
            </ol>

            <div className="place-pill">
              <span className="pin-circ"><Icon.Pin size={14} /></span>
              <div className="pp-text">
                <div className="pp-name">{config.gift.placeName}</div>
                <div className="pp-addr">{config.gift.address}</div>
              </div>
              <span className="pp-link">Map ↗</span>
            </div>
          </div>

          <p style={{ fontSize: 11.5, color: 'var(--ink-400)', textAlign: 'center', marginTop: 16, lineHeight: 1.45 }}>
            By accepting you agree to follow the brand guidelines.
          </p>
        </div>

        <div className="bottom-bar">
          <button className="btn btn-primary" onClick={() => nav('/creator/visit')}>
            Accept & Commit
          </button>
          <button className="btn-ghost" onClick={() => nav('/')}>Not this time</button>
        </div>
      </PhoneShell>
    </StageWrap>
  )
}

/* ============================================================ */
/* Creator Page 2: Your Dibs is Ready                            */
/* ============================================================ */

function CreatorVisit() {
  const nav = useNavigate()
  const { config } = useConfig()
  const [checkedPlace, setCheckedPlace] = useState(false)
  const [emailedHost, setEmailedHost] = useState(false)
  const canContinue = checkedPlace && emailedHost

  const hostFirst = config.todo.contactName.split(' ')[0]

  return (
    <StageWrap label="Creator · Your Dibs is ready">
      <PhoneShell brand={config.brand} tabIndex={0} onBack={() => nav('/creator/brief')}>
        <div className="scroll-body">
          <div className="section-head">
            <h1>Your Dibs is ready</h1>
            <p>Set up your visit, then come back here when you're done.</p>
            <a className="brief-link" onClick={() => nav('/creator/brief')}>
              <Icon.Note /> Review campaign brief <Icon.ArrowRight />
            </a>
          </div>

          {/* Re-show the dibs card so it stays a tangible reminder of the gift */}
          <div style={{ marginBottom: 16 }}>
            <DibsCard gift={config.gift} />
          </div>

          {/* Step 1 — Check it out */}
          <div className={`step-card ${checkedPlace ? 'done' : ''}`}>
            <div className="step-row">
              <span className="step-num">{checkedPlace ? <Icon.Check /> : '1'}</span>
              <span className="step-title">Check it out</span>
            </div>
            <div className="step-body">
              Make sure {config.gift.placeName} is somewhere you'd actually love to visit.
              <div className="place-pill">
                <span className="pin-circ"><Icon.Pin size={14} /></span>
                <div className="pp-text">
                  <div className="pp-name">{config.gift.placeName}</div>
                  <div className="pp-addr">{config.gift.address}</div>
                </div>
                <span className="pp-link">Map ↗</span>
              </div>
              <div
                className={`check-row ${checkedPlace ? 'checked' : ''}`}
                onClick={() => setCheckedPlace(!checkedPlace)}
              >
                <span className="box">{checkedPlace && <Icon.Check />}</span>
                <span className="label">I've checked it out</span>
              </div>
            </div>
          </div>

          {/* Step 2 — Email Jeff */}
          <div className={`step-card ${emailedHost ? 'done' : ''}`}>
            <div className="step-row">
              <span className="step-num">{emailedHost ? <Icon.Check /> : '2'}</span>
              <span className="step-title">Email {hostFirst} to set up your time</span>
            </div>
            <div className="step-body">
              Reach out to {config.todo.contactName} at {config.brand.name} to pick a date that works.
              <div className="contact-pill">
                <span className="av">{hostFirst[0]}</span>
                <div className="ct-text">
                  <div className="ct-name">{config.todo.contactName} · {config.todo.contactRole}</div>
                  <div className="ct-mail">{config.todo.contactEmail}</div>
                </div>
                <a
                  className="ct-link"
                  href={`mailto:${config.todo.contactEmail}?subject=Setting up my Dibs visit&body=Hi ${hostFirst},`}
                >
                  <Icon.Mail /> Open
                </a>
              </div>
              <div
                className={`check-row ${emailedHost ? 'checked' : ''}`}
                onClick={() => setEmailedHost(!emailedHost)}
              >
                <span className="box">{emailedHost && <Icon.Check />}</span>
                <span className="label">I've emailed {hostFirst}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-bar">
          <button
            className={`btn btn-primary ${!canContinue ? 'disabled' : ''}`}
            disabled={!canContinue}
            onClick={() => canContinue && nav('/creator/plan')}
          >
            {canContinue ? `I've emailed ${hostFirst} to set up my time` : 'Complete both steps to continue'}
          </button>
        </div>
      </PhoneShell>
    </StageWrap>
  )
}

/* ============================================================ */
/* Creator Page 3: Plan the date                                  */
/* ============================================================ */

function CreatorPlan() {
  const nav = useNavigate()
  const { config } = useConfig()
  const [date, setDate] = useState('')
  return (
    <StageWrap label="Creator · Plan your visit">
      <PhoneShell brand={config.brand} tabIndex={1} onBack={() => nav('/creator/visit')}>
        <div className="scroll-body">
          <div className="section-head">
            <h1>Plan your visit</h1>
            <p>Have you planned the date for your visit to {config.gift.placeName}? Tell us when you're going.</p>
          </div>

          <div style={{ marginBottom: 16 }}>
            <DibsCard gift={config.gift} />
          </div>

          <div className="brief-section-card">
            <div className="section-label">
              <span className="dot"><Icon.Pin size={11} /></span>
              When are you going?
            </div>
            <div className="date-row">
              <label htmlFor="visit-date">Pick a date for your visit</label>
              <input
                id="visit-date"
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>
            <p style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 12, lineHeight: 1.5 }}>
              We'll send you a reminder the day before — don't forget to bring your phone for photos!
            </p>
          </div>
        </div>

        <div className="bottom-bar">
          <button
            className={`btn btn-primary ${!date ? 'disabled' : ''}`}
            disabled={!date}
            onClick={() => date && nav('/creator/enjoy')}
          >
            I've planned my visit
          </button>
        </div>
      </PhoneShell>
    </StageWrap>
  )
}

/* ============================================================ */
/* Creator Page 4: Enjoy your meal                                */
/* ============================================================ */

function CreatorEnjoy() {
  const nav = useNavigate()
  const { config } = useConfig()
  const [confirmOpen, setConfirmOpen] = useState(false)
  return (
    <StageWrap label="Creator · Enjoy your meal">
      <PhoneShell brand={config.brand} tabIndex={1} onBack={() => nav('/creator/plan')}>
        <div className="scroll-body">
          <div className="celebration">
            <div className="emoji-big">🍽️</div>
            <h2>Enjoy your meal!</h2>
            <p>Have a great visit to {config.gift.placeName}.</p>
            <p>Come back here right after — we'll guide you through posting.</p>
          </div>

          <div className="next-up">
            <span className="badge">Next up</span>
            <span className="text">Post about your visit on your primary platform</span>
          </div>

          <div style={{ padding: '20px 0 0' }}>
            <DibsCard gift={config.gift} />
          </div>
        </div>

        <div className="bottom-bar">
          <button className="btn btn-primary" onClick={() => setConfirmOpen(true)}>
            I'm ready to post
          </button>
        </div>

        {confirmOpen && (
          <div className="modal-overlay" onClick={() => setConfirmOpen(false)}>
            <div className="modal-card" onClick={e => e.stopPropagation()}>
              <h3>Ready to post?</h3>
              <p>You'll upload your content next so the brand can review it before it goes live.</p>
              <button className="btn btn-primary" onClick={() => nav('/creator/post')}>Yes, let's post</button>
              <button className="btn-ghost" onClick={() => setConfirmOpen(false)}>Not yet</button>
            </div>
          </div>
        )}
      </PhoneShell>
    </StageWrap>
  )
}

/* ============================================================ */
/* Creator Page 5: Post placeholder                               */
/* ============================================================ */

function CreatorPost() {
  const nav = useNavigate()
  const { config } = useConfig()
  return (
    <StageWrap label="Creator · Post">
      <PhoneShell brand={config.brand} tabIndex={2} onBack={() => nav('/creator/enjoy')}>
        <div className="scroll-body">
          <div className="section-head">
            <h1>Time to post</h1>
            <p>Upload your content for {config.brand.name} to review.</p>
          </div>

          <div className="post-placeholder">
            <div className="ph-icon">📱</div>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Existing post flow</h2>
            <p style={{ fontSize: 13, color: 'var(--ink-500)', lineHeight: 1.5 }}>
              From here the creator drops into the existing upload + caption + brief-review flow
              already used for gifted product campaigns.
            </p>
          </div>
        </div>

        <div className="bottom-bar">
          <button className="btn btn-primary" onClick={() => nav('/')}>Done · back to index</button>
        </div>
      </PhoneShell>
    </StageWrap>
  )
}

/* ============================================================ */
/* BRAND PORTAL — Dibs setup                                     */
/* ============================================================ */

function BrandSetup() {
  const nav = useNavigate()
  const { config, setConfig } = useConfig()
  const [draft, setDraft] = useState(config)
  const [savedFlash, setSavedFlash] = useState(false)

  const update = (path, value) => {
    setDraft(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      let cur = next
      for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]]
      cur[path[path.length - 1]] = value
      return next
    })
  }
  const updateInstruction = (idx, value) => {
    setDraft(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      next.todo.instructions[idx] = value
      return next
    })
  }
  const addInstruction = () => {
    setDraft(prev => ({
      ...prev,
      todo: { ...prev.todo, instructions: [...prev.todo.instructions, ''] },
    }))
  }
  const removeInstruction = (idx) => {
    setDraft(prev => ({
      ...prev,
      todo: { ...prev.todo, instructions: prev.todo.instructions.filter((_, i) => i !== idx) },
    }))
  }
  const save = () => {
    setConfig(draft)
    setSavedFlash(true)
    setTimeout(() => setSavedFlash(false), 2200)
  }

  const hostFirst = (draft.todo.contactName || 'Jeff').split(' ')[0]

  return (
    <div className="brand-stage">
      <div className="brand-topbar">
        <div className="crumb">
          <span>Brand portal</span>
          <span className="sep">/</span>
          <span>Drops Kitchen</span>
          <span className="sep">/</span>
          <span className="here">Set up Dibs</span>
        </div>
        <button className="back-home" onClick={() => nav('/')}>← Back to index</button>
      </div>

      <div className="brand-page">
        {/* Form */}
        <div className="brand-form">
          <h1>Set up your Dibs offer</h1>
          <p className="form-sub">
            This is what your creators will see in their app — a simple "what you get"
            card plus a short list of things they need to do.
          </p>

          {/* Section 1: What they get */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="sec-num">1</span>
              <h2>What they get</h2>
            </div>
            <p className="sec-desc">
              The card creators see in their brief. Keep the text short and warm — it
              prints as if it were a little gift card.
            </p>

            <div className="field">
              <label>Gift text</label>
              <input
                type="text"
                value={draft.gift.headline}
                onChange={e => update(['gift', 'headline'], e.target.value)}
                placeholder="Complimentary meal for you"
              />
              <span className="hint">e.g. "Complimentary meal for you", "A coffee on us", "10% off any service"</span>
            </div>

            <div className="field-row">
              <div className="field">
                <label>Location name</label>
                <input
                  type="text"
                  value={draft.gift.placeName}
                  onChange={e => update(['gift', 'placeName'], e.target.value)}
                  placeholder="Adobe Grid Market Eatery"
                />
              </div>
              <div className="field">
                <label>Address</label>
                <input
                  type="text"
                  value={draft.gift.address}
                  onChange={e => update(['gift', 'address'], e.target.value)}
                  placeholder="1142 Mission St, San Francisco, CA"
                />
              </div>
            </div>
          </div>

          {/* Section 2: What they need to do */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="sec-num">2</span>
              <h2>What they need to do</h2>
            </div>
            <p className="sec-desc">
              The conditions creators see, plus your contact info so they can reach out
              to set up the visit.
            </p>

            <div className="field">
              <label>Instructions</label>
              <span className="hint">Shown as a numbered list. Visiting and posting are added automatically.</span>
              <div className="instruction-list">
                {draft.todo.instructions.map((text, i) => (
                  <div key={i} className="instruction-row">
                    <span className="num">{i + 1}</span>
                    <input
                      type="text"
                      value={text}
                      onChange={e => updateInstruction(i, e.target.value)}
                      placeholder="What should the creator do?"
                    />
                    <button className="remove" onClick={() => removeInstruction(i)} aria-label="remove">×</button>
                  </div>
                ))}
              </div>
              <button className="add-instruction" onClick={addInstruction}>+ Add instruction</button>
            </div>

            <div className="field-row" style={{ marginTop: 18 }}>
              <div className="field">
                <label>Brand contact name</label>
                <input
                  type="text"
                  value={draft.todo.contactName}
                  onChange={e => update(['todo', 'contactName'], e.target.value)}
                  placeholder="Jeff"
                />
              </div>
              <div className="field">
                <label>Brand contact role</label>
                <input
                  type="text"
                  value={draft.todo.contactRole}
                  onChange={e => update(['todo', 'contactRole'], e.target.value)}
                  placeholder="Owner"
                />
              </div>
            </div>

            <div className="field">
              <label>Brand contact email</label>
              <input
                type="email"
                value={draft.todo.contactEmail}
                onChange={e => update(['todo', 'contactEmail'], e.target.value)}
                placeholder="jeff@dropskitchen.co"
              />
              <span className="hint">Creators will email this person to set up their visit.</span>
            </div>
          </div>

          <div className="brand-actions">
            <button className="btn-cancel" onClick={() => setDraft(config)}>Cancel</button>
            <button className="btn-save" onClick={save}>Save changes</button>
          </div>
        </div>

        {/* Right rail: live preview */}
        <div className="preview-rail">
          <h3><span className="live-dot" /> Live creator preview</h3>
          <div className="preview-phone">
            <div className="mini-status">
              <span>9:41</span>
              <span>●●●</span>
            </div>
            <div className="mini-nav">
              <span className="mn-back">‹</span>
              <span className="mn-av" style={{ background: draft.brand.accent }} />
              <div className="mn-text">
                <div className="nm">{draft.brand.name}</div>
                <div className="sb">{draft.brand.subtitle}</div>
              </div>
            </div>
            <div className="mini-tabs">
              <span>Brief</span>
              <span className="active">Visit</span>
              <span>Post</span>
              <span>Publish</span>
            </div>
            <div className="mini-body">
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 18, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: 4 }}>
                  Your Dibs is ready
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-500)', lineHeight: 1.45 }}>
                  Set up your visit, then come back here when you're done.
                </div>
              </div>

              {/* Mini Dibs card */}
              <DibsCard gift={draft.gift} />

              {/* Mini step preview */}
              <div style={{ marginTop: 14 }}>
                <div className="step-card">
                  <div className="step-row">
                    <span className="step-num">1</span>
                    <span className="step-title">Check it out</span>
                  </div>
                  <div className="step-body" style={{ fontSize: 12 }}>
                    Make sure {draft.gift.placeName} is somewhere you'd love to visit.
                  </div>
                </div>
                <div className="step-card">
                  <div className="step-row">
                    <span className="step-num">2</span>
                    <span className="step-title">Email {hostFirst} to set up your time</span>
                  </div>
                  <div className="step-body" style={{ fontSize: 12 }}>
                    Reach out to {draft.todo.contactName} at {draft.brand.name}.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p style={{ fontSize: 11.5, color: 'var(--ink-500)', textAlign: 'center', marginTop: 14, lineHeight: 1.45 }}>
            Save changes to push them into the creator flow on the index.
          </p>
        </div>
      </div>

      {savedFlash && (
        <div className="saved-toast">
          <span className="check"><Icon.Check /></span>
          Saved — creator preview updated
        </div>
      )}
    </div>
  )
}

/* ============================================================ */
/* App                                                            */
/* ============================================================ */

export default function App() {
  return (
    <ConfigProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/creator/brief" element={<CreatorBrief />} />
        <Route path="/creator/visit" element={<CreatorVisit />} />
        <Route path="/creator/plan" element={<CreatorPlan />} />
        <Route path="/creator/enjoy" element={<CreatorEnjoy />} />
        <Route path="/creator/post" element={<CreatorPost />} />
        <Route path="/brand/setup" element={<BrandSetup />} />
      </Routes>
    </ConfigProvider>
  )
}
