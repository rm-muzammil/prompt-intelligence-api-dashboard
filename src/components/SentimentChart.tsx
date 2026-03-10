import { useEffect,useState } from "react"
import { getSentiment } from "../api"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

interface SentimentChartProps {
  refreshKey: any
}

export default function SentimentChart({ refreshKey }: SentimentChartProps){

  const [data,setData] = useState([])

  useEffect(()=>{
    getSentiment().then(setData)
  },[refreshKey])

  return(
    <div className="card">

      <h3>Sentiment Distribution</h3>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <XAxis dataKey="sentiment" stroke="#94a3b8"/>
          <YAxis stroke="#94a3b8"/>

          <Tooltip/>

          <Bar
            dataKey="count"
            fill="#22c55e"
            radius={[6,6,0,0]}
            animationDuration={800}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  )
}