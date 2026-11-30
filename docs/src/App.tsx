import { Navigate, Route, Routes } from 'react-router-dom'
import { ComponentPage, ComponentsIndex, FoundationPage, FoundationsIndex, Home } from './pages'
import { Shell } from './shell'

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/foundations" element={<FoundationsIndex />} />
        <Route path="/foundations/:id" element={<FoundationPage />} />
        <Route path="/components" element={<ComponentsIndex />} />
        <Route path="/components/:id" element={<ComponentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  )
}
