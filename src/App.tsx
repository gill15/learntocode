import { Navigate, Route, Routes, Link } from 'react-router-dom'
import './App.css'
import { Home } from './pages/Home'
import { ExercisePage } from './pages/Exercise'
import { AiLabPage } from './pages/AiLab'

export default function App() {
  return (
    <div className="appShell crtScreen">
      <header className="topBar">
        <div className="topBarInner">
          <div className="brand">LearnToCode</div>
          <Link className="topNavLink" to="/ai">
            AI Lab
          </Link>
          <div className="tagline">Full Python course · drag lines · live score</div>
        </div>
      </header>

      <main className="appMain">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai" element={<AiLabPage />} />
          <Route path="/exercise/:exerciseId" element={<ExercisePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
