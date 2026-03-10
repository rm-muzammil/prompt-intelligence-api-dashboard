import PromptForm from "../components/PromptForm"
import Stats from "../components/Stats"
import ActivityChart from "../components/ActivityChart"
import SentimentChart from "../components/SentimentChart"
import CategoryChart from "../components/CategoryChart"
import KeywordList from "../components/KeywordList"
import { useState } from "react"

export default function Dashboard(){

  const [refreshKey, setRefreshKey] = useState(0)

  const refreshDashboard = () => {
    setRefreshKey(prev => prev + 1)
  }

  return(

    <div className="dashboard-grid">

      <div className="grid-card prompt">
        <PromptForm onSaved={refreshDashboard} />
      </div>

      <div className="grid-card activity">
        <ActivityChart refreshKey={refreshKey}/>
      </div>
      <div className="grid-card keywords">
        <KeywordList refreshKey={refreshKey}/>
      </div>

      <div className="grid-card stats">
        <Stats refreshKey={refreshKey}/>
      </div>

      <div className="grid-card category">
        <CategoryChart refreshKey={refreshKey}/>
      </div>


      <div className="grid-card sentiment">
        <SentimentChart refreshKey={refreshKey}/>
      </div>

    </div>

  )

}