import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { CollectionPage } from './pages/CollectionPage'
import { LegacyPage } from './pages/LegacyPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/legacy" element={<LegacyPage />} />
      </Routes>
    </Router>
  )
}

export default App
