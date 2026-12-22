import { ArrowUpRight, Sparkles } from 'lucide-react'

function Navbar() {
  return (
    <header className="site-header" id="home">
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="JobInsight AI home">
          <span className="brand-mark">
            <Sparkles size={19} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>
            JobInsight <span className="brand-ai">AI</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#analyze">Analyze Job</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#analyze">
          Get started <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}

export default Navbar
