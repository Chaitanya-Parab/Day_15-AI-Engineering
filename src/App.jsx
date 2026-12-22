import { useState } from 'react'
import AnalysisResults from './components/AnalysisResults.jsx'
import Hero from './components/Hero.jsx'
import JobAnalysisForm from './components/JobAnalysisForm.jsx'
import LoadingState from './components/LoadingState.jsx'
import Navbar from './components/Navbar.jsx'
import './App.css'

const initialForm = { jobRole: '', jobDescription: '' }

function getErrorMessage(payload) {
  if (typeof payload?.error === 'string') return payload.error
  if (typeof payload?.message === 'string') return payload.message
  return null
}

function getDocumentLink(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return {
      url: null,
      error: 'The analysis is ready, but the workflow did not return a Google Docs link.',
    }
  }

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error('Unsupported URL protocol')
    }
    return { url: url.href, error: null }
  } catch {
    return {
      url: null,
      error: 'The workflow returned an invalid Google Docs link.',
    }
  }
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [fieldErrors, setFieldErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [notice, setNotice] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setFieldErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setNotice(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!form.jobRole.trim()) nextErrors.jobRole = 'Please enter a job role.'
    if (!form.jobDescription.trim()) {
      nextErrors.jobDescription = 'Please paste the job description.'
    }

    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setNotice({
        type: 'error',
        message: 'Add the missing information before starting your analysis.',
      })
      return
    }

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim()
    if (!webhookUrl) {
      setNotice({
        type: 'error',
        message:
          'Add your n8n webhook URL to a .env.local file, then restart the development server.',
      })
      return
    }

    let endpoint
    try {
      endpoint = new URL(webhookUrl)
      if (endpoint.protocol !== 'https:' && endpoint.protocol !== 'http:') {
        throw new Error('The webhook URL must use HTTP or HTTPS.')
      }
    } catch (error) {
      setNotice({
        type: 'error',
        message:
          error.message === 'The webhook URL must use HTTP or HTTPS.'
            ? error.message
            : 'The n8n webhook URL is not valid. Check VITE_N8N_WEBHOOK_URL in .env.local.',
      })
      return
    }

    setIsLoading(true)
    setResult(null)
    setNotice(null)

    try {
      // Send only the form values to the existing n8n workflow; credentials stay in n8n.
      const response = await fetch(endpoint.href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobRole: form.jobRole.trim(),
          jobDescription: form.jobDescription.trim(),
        }),
      })
      const responseText = await response.text()
      let payload

      try {
        payload = JSON.parse(responseText)
      } catch {
        if (!response.ok) {
          throw new Error(
            `The n8n workflow returned an error (HTTP ${response.status}).`,
          )
        }
        throw new Error(
          'The n8n webhook returned an invalid response. Expected a JSON object.',
        )
      }

      if (!response.ok) {
        throw new Error(
          getErrorMessage(payload) ??
            `The n8n workflow returned an error (HTTP ${response.status}).`,
        )
      }

      if (
        !payload ||
        typeof payload !== 'object' ||
        Array.isArray(payload)
      ) {
        throw new Error(
          'The n8n webhook returned an invalid response. Expected a JSON object.',
        )
      }

      if (payload.error || payload.success === false || payload.status === 'error') {
        throw new Error(
          getErrorMessage(payload) ??
            'The n8n workflow could not complete the analysis. Please try again.',
        )
      }

      if (typeof payload.analysis !== 'string' || !payload.analysis.trim()) {
        throw new Error(
          'The n8n response is missing its analysis text. Check the workflow response field named "analysis".',
        )
      }

      const document = getDocumentLink(payload.documentUrl)
      setResult({
        jobRole: form.jobRole.trim(),
        analysis: payload.analysis,
        documentUrl: document.url,
        documentError: document.error,
      })
      setNotice(
        document.error
          ? { type: 'warning', message: document.error }
          : { type: 'success', message: 'Your job analysis is ready.' },
      )
    } catch (error) {
      setNotice({
        type: 'error',
        message:
          error instanceof TypeError
            ? 'Could not reach the n8n webhook. Check your connection, webhook URL, and n8n CORS settings.'
            : error.message ||
              'Something went wrong while analyzing this job. Please try again.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  function handleReset() {
    setForm(initialForm)
    setFieldErrors({})
    setResult(null)
    setNotice(null)
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.analysis)
      setNotice({ type: 'success', message: 'Analysis copied to your clipboard.' })
      return true
    } catch {
      setNotice({
        type: 'error',
        message:
          'Could not copy the analysis. Check your browser clipboard permissions and try again.',
      })
      return false
    }
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="workspace section-wrap" id="analyze" aria-labelledby="form-title">
          <div className="workspace-heading">
            <div>
              <span className="eyebrow">YOUR NEXT OPPORTUNITY, DECODED</span>
              <h2 id="form-title">Start with the job description</h2>
              <p>Share a role and its description to get a focused, practical breakdown.</p>
            </div>
            <div className="workspace-step" aria-label="Step 1 of 1">
              <span>01</span> ANALYSIS
            </div>
          </div>

          <JobAnalysisForm
            form={form}
            fieldErrors={fieldErrors}
            isLoading={isLoading}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />

          {notice && (
            <div
              className={`notice notice-${notice.type}`}
              role={notice.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              <span className="notice-mark" aria-hidden="true">
                {notice.type === 'error' ? '!' : notice.type === 'warning' ? 'i' : '✓'}
              </span>
              {notice.message}
            </div>
          )}
        </section>

        <section
          className="results-area section-wrap"
          aria-live="polite"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <LoadingState />
          ) : result ? (
            <AnalysisResults result={result} onCopy={handleCopy} />
          ) : (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">
                <span>✳</span>
              </div>
              <h2>Your insights will appear here</h2>
              <p>
                Your analysis will include the skills, responsibilities, and
                preparation topics that matter most.
              </p>
              <div className="empty-topics">
                <span>Skills</span>
                <span>Interview prep</span>
                <span>Google Docs report</span>
              </div>
            </div>
          )}
        </section>

        <section className="about-strip section-wrap" id="about">
          <span className="about-mark" aria-hidden="true">
            ✳
          </span>
          <div>
            <h2>A clearer path to your next role.</h2>
            <p>
              JobInsight AI turns a long job description into a practical guide
              for your application and interview prep.
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span className="footer-brand">JobInsight AI</span>
        <span>Make your next move with confidence.</span>
      </footer>
    </>
  )
}

export default App
