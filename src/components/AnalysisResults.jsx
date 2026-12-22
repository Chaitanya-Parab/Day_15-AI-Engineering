import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Clipboard,
  Code2,
  GraduationCap,
  Layers3,
  ListChecks,
  MessageSquareText,
  Sparkles,
} from 'lucide-react'

const analysisSections = [
  {
    title: 'Job Role Overview',
    icon: BriefcaseBusiness,
    headings: ['job role overview', 'role overview', 'job overview', 'overview'],
  },
  {
    title: 'Required Technical Skills',
    icon: ListChecks,
    headings: ['required technical skills', 'technical skills', 'required skills'],
  },
  {
    title: 'Programming Languages',
    icon: Code2,
    headings: ['programming languages', 'languages'],
  },
  {
    title: 'Frameworks and Technologies',
    icon: Layers3,
    headings: [
      'frameworks and technologies',
      'frameworks',
      'tools and technologies',
      'technologies',
    ],
  },
  {
    title: 'Important Qualifications',
    icon: GraduationCap,
    headings: ['important qualifications', 'qualifications', 'education'],
  },
  {
    title: 'Key Responsibilities',
    icon: Check,
    headings: ['key responsibilities', 'responsibilities'],
  },
  {
    title: 'Technical Interview Questions',
    icon: MessageSquareText,
    headings: ['technical interview questions', 'interview questions'],
  },
  {
    title: 'Recommended Preparation Topics',
    icon: BookOpenCheck,
    headings: ['recommended preparation topics', 'preparation topics'],
  },
]

function normalizeHeading(line) {
  return line
    .trim()
    .replace(/^#{1,6}\s*/, '')
    .replace(/^\*+|\*+$/g, '')
    .replace(/^\d+[\s.)-]+/, '')
    .replace(/[:*_`]/g, '')
    .trim()
    .toLowerCase()
}

function splitAnalysis(analysis) {
  const sections = []
  let currentSection = null
  let unmatchedLines = []

  for (const line of analysis.split(/\r?\n/)) {
    const normalizedLine = normalizeHeading(line)
    const matchedSection = analysisSections.find((section) =>
      section.headings.includes(normalizedLine),
    )

    if (matchedSection) {
      if (currentSection) sections.push(currentSection)
      else if (unmatchedLines.some((unmatchedLine) => unmatchedLine.trim())) {
        sections.push({ title: 'Overview', lines: unmatchedLines })
      }
      currentSection = { title: matchedSection.title, lines: [] }
      unmatchedLines = []
    } else if (currentSection) {
      currentSection.lines.push(line)
    } else {
      unmatchedLines.push(line)
    }
  }

  if (currentSection) sections.push(currentSection)
  else unmatchedLines = analysis.split(/\r?\n/)

  if (sections.length === 0) {
    return [{ title: 'Full analysis', lines: unmatchedLines }]
  }

  return sections.filter((section) =>
    section.lines.some((line) => line.trim()),
  )
}

function AnalysisResults({ result, onCopy }) {
  const [copied, setCopied] = useState(false)
  const sections = splitAnalysis(result.analysis)

  async function handleCopy() {
    const didCopy = await onCopy()
    if (!didCopy) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="results-dashboard">
      <div className="results-header">
        <div>
          <span className="eyebrow">
            <span className="results-live-dot" />
            YOUR ANALYSIS IS READY
          </span>
          <h2>Here’s the opportunity, unpacked.</h2>
          <p>
            A closer look at <strong>{result.jobRole}</strong> and what it takes
            to make your next move.
          </p>
        </div>
        <span className="results-role-chip">
          <Sparkles size={14} aria-hidden="true" />
          AI-powered insights
        </span>
      </div>

      <div className="results-actions">
        <div className="results-section-count">
          <span>{sections.length.toString().padStart(2, '0')}</span>
          {sections.length === 1 ? 'INSIGHT' : 'INSIGHTS'}
        </div>
        <div className="results-buttons">
          <button className="button button-copy" type="button" onClick={handleCopy}>
            {copied ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Clipboard size={15} aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy analysis'}
          </button>
          {result.documentUrl ? (
            <a
              className="button button-primary docs-button"
              href={result.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Google Docs Report
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <button
              className="button button-primary docs-button"
              type="button"
              disabled
              title={result.documentError}
            >
              Open Google Docs Report
            </button>
          )}
        </div>
      </div>

      <div className="analysis-cards">
        {sections.map((section, index) => {
          const Icon =
            analysisSections.find((item) => item.title === section.title)?.icon ??
            Sparkles

          return (
            <article
              className={`analysis-card${index === 0 ? ' analysis-card-featured' : ''}`}
              key={`${section.title}-${index}`}
            >
              <div className="analysis-card-heading">
                <span className="analysis-card-icon">
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3>{section.title}</h3>
                <span className="analysis-card-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <pre className="analysis-copy">{section.lines.join('\n').trim()}</pre>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default AnalysisResults
