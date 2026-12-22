import { ArrowDown, ArrowUpRight, Check, FileSearch, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section className="hero-section section-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="kicker-dot" />
          YOUR CAREER, WITH CLARITY
        </div>
        <h1 id="hero-title">
          Understand Every
          <br />
          Job Opportunity <span>with AI.</span>
        </h1>
        <p className="hero-description">
          Analyze job descriptions, discover required skills and prepare
          smarter for interviews.
        </p>
        <div className="hero-actions">
          <a className="button button-primary hero-button" href="#analyze">
            Start Analysis <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="hero-secondary" href="#about">
            See how it works <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-proof">
          <span className="proof-check">
            <Check size={12} strokeWidth={3} aria-hidden="true" />
          </span>
          <span>From job description to interview-ready</span>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-glow" />
        <div className="analysis-preview">
          <div className="preview-top">
            <span className="preview-icon">
              <FileSearch size={17} />
            </span>
            <span className="preview-caption">JOB DESCRIPTION</span>
            <span className="preview-status">READY TO ANALYZE</span>
          </div>
          <div className="preview-title-line" />
          <div className="preview-line line-long" />
          <div className="preview-line line-mid" />
          <div className="preview-line line-short" />
          <div className="preview-divider" />
          <div className="preview-insight">
            <span className="insight-sparkle">
              <Sparkles size={15} />
            </span>
            <span className="insight-lines">
              <span />
              <span />
            </span>
            <span className="insight-badge">AI INSIGHT</span>
          </div>
        </div>
        <div className="floating-note note-skills">
          <span className="note-icon note-icon-blue">
            <Check size={14} strokeWidth={2.5} />
          </span>
          <span>
            <strong>Skills, clarified</strong>
            <small>Know what matters</small>
          </span>
        </div>
        <div className="floating-note note-interview">
          <span className="note-icon note-icon-lilac">
            <Sparkles size={14} />
          </span>
          <span>
            <strong>Prep with purpose</strong>
            <small>Walk in more confident</small>
          </span>
        </div>
        <div className="visual-stamp">
          <Sparkles size={17} />
        </div>
      </div>
    </section>
  )
}

export default Hero
