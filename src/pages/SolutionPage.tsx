import { useParams, Navigate } from 'react-router-dom'
import { ScenarioDetail } from '../components/ScenarioDetail'
import { scenarios } from '../content/siteContent'

export function SolutionPage() {
  const { id } = useParams<{ id: string }>()
  const scenario = id ? scenarios[id] : undefined

  if (!scenario) {
    return <Navigate to="/solutions" replace />
  }

  return <ScenarioDetail scenario={scenario} />
}
