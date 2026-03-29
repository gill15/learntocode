import { Link } from 'react-router-dom'
import { pythonCourse } from '../data/course'

export function Home() {
  const total = pythonCourse.reduce((n, m) => n + m.exercises.length, 0)

  return (
    <div className="container">
      <div className="hero">
        <h1 className="heroTitle">Python course: learn by ordering lines</h1>
        <p className="heroSubtitle">
          Work through modules from first steps to classes and comprehensions. Drag lines into the right order;
          the percentage shows how close you are.
        </p>
        <p className="courseMeta">
          {pythonCourse.length} modules · {total} exercises
        </p>
        <div className="heroAiLink">
          <Link className="btn btnPrimary" to="/ai">
            AI Lab — generate code → exercise
          </Link>
        </div>
      </div>

      {pythonCourse.map((mod, modIndex) => (
        <section key={mod.id} id={`module-${mod.id}`} className="moduleSection panel">
          <div className="moduleHeader">
            <div className="moduleBadge">
              Module {modIndex + 1}
            </div>
            <h2 className="moduleTitle">{mod.title}</h2>
            <p className="moduleDescription">{mod.description}</p>
          </div>

          <div className="exerciseGrid">
            {mod.exercises.map((ex, i) => (
              <Link key={ex.id} to={`/exercise/${ex.id}`} className="exerciseCard">
                <div className="exerciseCardStep">
                  {modIndex + 1}.{i + 1}
                </div>
                <div className="exerciseCardTitle">{ex.title}</div>
                <div className="exerciseCardPrompt">{ex.prompt}</div>
                <div className="exerciseCardMeta">Drag-to-order • {ex.lines.length} lines</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
