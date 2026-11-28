import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { SolutionsList } from './pages/SolutionsList'
import { SolutionPage } from './pages/SolutionPage'
import { MediaPage } from './pages/MediaPage'
import { ContactPage } from './pages/ContactPage'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<SolutionsList />} />
        <Route path="/solutions/:id" element={<SolutionPage />} />
        <Route path="/media" element={<MediaPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
