import { useEffect,useState } from "react"
import { getStats } from "../api"

interface StatsType {
  total_prompts?: number
  avg_length?: number
}
interface StatsProps {
  refreshKey: any
}

export default function Stats({refreshKey}: StatsProps){

  const [stats,setStats] = useState<StatsType>({ total_prompts: 0, avg_length: 0 })

  useEffect(()=>{
    getStats().then(setStats)
  },[refreshKey])

  return(

    <div className="stats-grid">

      <div className="stat-card">
        <h4>Total Prompts</h4>
        <h2>{stats.total_prompts || 0}</h2>
      </div>

      <div className="stat-card">
        <h4>Avg Length</h4>
        <h2>{Math.round(stats.avg_length || 0)}</h2>
      </div>

    </div>

  )
}