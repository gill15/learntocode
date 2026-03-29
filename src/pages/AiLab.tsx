import { useCallback, useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { generateSnippet } from '../lib/aiGenerateSnippet'
import { AI_GENERATED_EXERCISE_ID, persistAiExercise } from '../lib/aiExerciseStorage'
import { AI_TOPICS, type AiTopicId } from '../lib/aiSnippetTemplates'
import { codeStringToExercise } from '../lib/codeToExercise'

function randomSeed(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function AiLabPage() {
  const navigate = useNavigate()
  const topicSelectId = useId()
  const [topic, setTopic] = useState<AiTopicId>('loop')
  const [seed, setSeed] = useState(randomSeed)
  const [code, setCode] = useState('')
  const [source, setSource] = useState<string>('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  const runGenerate = useCallback(async () => {
    setBusy(true)
    setErr(null)
    try {
      const res = await generateSnippet(topic, seed)
      setCode(res.code)
      setSource(res.source)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Generation failed.')
    } finally {
      setBusy(false)
    }
  }, [topic, seed])

  function practice() {
    setErr(null)
    try {
      const label = AI_TOPICS.find((t) => t.id === topic)?.label ?? topic
      const exercise = codeStringToExercise(code, {
        title: `AI: ${label}`,
        prompt: 'Drag the lines into the correct order for this generated program.',
        hint: 'Start from imports/assignments at the top, then control flow, then output.',
        shuffleSeed: seed,
      })
      persistAiExercise(exercise)
      navigate(`/exercise/${AI_GENERATED_EXERCISE_ID}`)
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not build exercise.')
    }
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/" className="breadcrumbLink">
          Course
        </Link>
        <span className="breadcrumbSep">/</span>
        <span className="breadcrumbCurrent">AI Lab</span>
      </div>

      <section className="panel">
        <div className="panelHeader">
          <h1 className="panelTitle">AI Lab</h1>
          <div className="panelSubtitle">
            Generate a Python snippet (templates on device today; replace native code with TFLite / MediaPipe when
            ready). One tap turns it into the same drag-to-order exercise as the course.
          </div>
        </div>

        <div className="aiLabGrid">
          <div>
            <label className="aiLabLabel" htmlFor={topicSelectId}>
              Topic
            </label>
            <select
              id={topicSelectId}
              className="aiLabSelect"
              value={topic}
              onChange={(e) => setTopic(e.target.value as AiTopicId)}
            >
              {AI_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <span className="aiLabLabel">Variation</span>
            <div className="aiLabSeedRow">
              <code className="aiLabSeed">{seed}</code>
              <button type="button" className="btn btnSecondary" onClick={() => setSeed(randomSeed())}>
                New seed
              </button>
            </div>
          </div>
        </div>

        <div className="buttonRow">
          <button type="button" className="btn btnPrimary" onClick={runGenerate} disabled={busy}>
            {busy ? 'Generating…' : 'Generate code'}
          </button>
          <button type="button" className="btn btnSuccess" onClick={practice} disabled={!code.trim()}>
            Practice as exercise
          </button>
        </div>

        {source ? <div className="aiLabMeta">Source: {source}</div> : null}
        {err ? <div className="aiLabError">{err}</div> : null}

        {code ? (
          <pre className="aiLabPreview" tabIndex={0}>
            {code}
          </pre>
        ) : (
          <p className="muted aiLabEmpty">Generate a snippet, then open it as an exercise.</p>
        )}
      </section>
    </div>
  )
}
