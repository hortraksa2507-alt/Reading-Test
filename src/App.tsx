import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Levels } from './pages/Levels'
import { Practice } from './pages/Practice'
import { Progress } from './pages/Progress'
import { Results } from './pages/Results'
import { Tips } from './pages/Tips'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<Levels />} />
          <Route path="/practice/:passageId" element={<Practice />} />
          <Route path="/results/:passageId" element={<Results />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
