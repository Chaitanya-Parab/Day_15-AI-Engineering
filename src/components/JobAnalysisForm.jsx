import { ArrowUpRight, RotateCcw } from 'lucide-react'

function JobAnalysisForm({
  form,
  fieldErrors,
  isLoading,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form className="analysis-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="jobRole">Job Role</label>
          <input
            id="jobRole"
            name="jobRole"
            type="text"
            value={form.jobRole}
            onChange={onChange}
            placeholder="Enter job role (e.g. AI/ML Engineer Intern)."
            autoComplete="organization-title"
            aria-invalid={Boolean(fieldErrors.jobRole)}
            aria-describedby={fieldErrors.jobRole ? 'jobRole-error' : 'jobRole-hint'}
            disabled={isLoading}
          />
          {fieldErrors.jobRole ? (
            <span className="field-message field-error" id="jobRole-error">
              {fieldErrors.jobRole}
            </span>
          ) : (
            <span className="field-message" id="jobRole-hint">
              The position you’re interested in
            </span>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            value={form.jobDescription}
            onChange={onChange}
            placeholder="Paste the complete job description here."
            rows={7}
            aria-invalid={Boolean(fieldErrors.jobDescription)}
            aria-describedby={
              fieldErrors.jobDescription
                ? 'jobDescription-error'
                : 'jobDescription-hint'
            }
            disabled={isLoading}
          />
          {fieldErrors.jobDescription ? (
            <span className="field-message field-error" id="jobDescription-error">
              {fieldErrors.jobDescription}
            </span>
          ) : (
            <span className="field-message" id="jobDescription-hint">
              Include the full description for the most useful insights
            </span>
          )}
        </div>
      </div>
      <div className="form-footer">
        <p className="privacy-note">
          Your description is sent only to your configured n8n workflow.
        </p>
        <div className="form-actions">
          <button
            className="button button-reset"
            type="button"
            onClick={onReset}
            disabled={isLoading || (!form.jobRole && !form.jobDescription)}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Reset
          </button>
          <button className="button button-primary submit-button" type="submit" disabled={isLoading}>
            {isLoading ? 'Analyzing…' : 'Analyze Job Description'}
            {!isLoading && <ArrowUpRight size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </form>
  )
}

export default JobAnalysisForm
