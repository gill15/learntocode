import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { SortableCodeLines } from '../components/SortableCodeLines'
import { allExercises } from '../data/course'
import type { Exercise } from '../data/types'
import {
  AI_GENERATED_EXERCISE_ID,
  loadAiExerciseFromStorage,
} from '../lib/aiExerciseStorage'
import { positionalClosenessPercent } from '../lib/scoring'

export function ExercisePage() {
  const { exerciseId } = useParams()
  const navigate = useNavigate()

  const exercise = useMemo<Exercise | undefined>(() => {
    if (!exerciseId) return undefined
    if (exerciseId === AI_GENERATED_EXERCISE_ID) {
      return loadAiExerciseFromStorage() ?? undefined
    }
    return allExercises.find((e) => e.id === exerciseId)
  }, [exerciseId])

  const [order, setOrder] = useState<string[] | null>(null)
  const [lastChecked, setLastChecked] = useState<number | null>(null)

  useEffect(() => {
    if (!exercise) return
    setOrder(exercise.starterOrder)
    setLastChecked(null)
  }, [exerciseId, exercise])

  if (!exercise) {
    const isAi = exerciseId === AI_GENERATED_EXERCISE_ID
    return (
      <div className="container">
        <div className="panel">
          <div className="panelHeader">
            <h2 className="panelTitle">{isAi ? 'No AI exercise loaded' : 'Exercise not found'}</h2>
          </div>
          <p className="muted">
            {isAi ? 'Open AI Lab, generate code, then tap “Practice as exercise”.' : 'That exercise id doesn’t exist.'}
          </p>
          <div className="buttonRow">
            {isAi ? (
              <Link className="btn btnPrimary" to="/ai">
                Go to AI Lab
              </Link>
            ) : null}
            <Link className="btn btnSecondary" to="/">
              Back to course
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const ex = exercise
  const lineOrder = order ?? ex.starterOrder
  const closeness = positionalClosenessPercent(lineOrder, ex.solution)
  const isCorrect = closeness === 100
  const isAiGenerated = ex.id === AI_GENERATED_EXERCISE_ID

  function reset() {
    setOrder(ex.starterOrder.slice())
    setLastChecked(null)
  }

  function check() {
    setLastChecked(closeness)
  }

  function goNext() {
    if (isAiGenerated) {
      navigate('/ai')
      return
    }
    const idx = allExercises.findIndex((e) => e.id === ex.id)
    const next = allExercises[idx + 1] ?? allExercises[0]
    navigate(`/exercise/${next.id}`)
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link to="/" className="breadcrumbLink">
          Course
        </Link>
        <span className="breadcrumbSep">/</span>
        {isAiGenerated ? (
          <>
            <Link to="/ai" className="breadcrumbLink">
              AI Lab
            </Link>
            <span className="breadcrumbSep">/</span>
          </>
        ) : (
          <>
            <Link to={`/#module-${ex.moduleId}`} className="breadcrumbLink">
              {ex.moduleTitle}
            </Link>
            <span className="breadcrumbSep">/</span>
          </>
        )}
        <span className="breadcrumbCurrent">{ex.title}</span>
      </div>

      <section className="panel">
        <div className="panelHeader">
          <div>
            <h1 className="panelTitle">{ex.title}</h1>
            <div className="panelSubtitle">{ex.prompt}</div>
            {ex.hint ? <div className="hint">Hint: {ex.hint}</div> : null}
          </div>
        </div>

        <div
          className={`exerciseScoreSticky ${isCorrect ? 'exerciseScoreStickyCorrect' : ''}`}
          aria-live="polite"
        >
          <div className={`scorePill scorePillSticky ${isCorrect ? 'scorePillCorrect' : ''}`}>
            <div className="scorePillLabel">Closeness</div>
            <div className="scorePillValue">{closeness}%</div>
          </div>
        </div>

        <SortableCodeLines items={ex.lines} order={lineOrder} onOrderChange={setOrder} />
        <p className="touchDragHint">
          On touchscreens: press and hold a line for a moment, then drag to reorder.
        </p>

        <div className="buttonRow">
          <button className="btn btnSecondary" onClick={reset} type="button">
            Reset
          </button>
          <button className="btn btnPrimary" onClick={check} type="button">
            Check
          </button>
          {isCorrect ? (
            <button className="btn btnSuccess" onClick={goNext} type="button">
              {isAiGenerated ? 'Back to AI Lab →' : 'Correct! Next →'}
            </button>
          ) : null}
        </div>

        {lastChecked !== null ? (
          <div className="checkResult">
            {lastChecked === 100 ? (
              <strong>Perfect.</strong>
            ) : (
              <strong>Checked:</strong>
            )}{' '}
            {lastChecked}% correct positions.
          </div>
        ) : null}
      </section>
    </div>
  )
}
