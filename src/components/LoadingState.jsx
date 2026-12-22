import { Sparkles } from 'lucide-react'

function LoadingState() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span className="loading-sparkle" aria-hidden="true">
        <Sparkles size={18} />
      </span>
      <h2>Analyzing your job description...</h2>
      <p>Our AI is finding the details that can help you prepare.</p>
      <div className="loading-progress" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}

export default LoadingState
