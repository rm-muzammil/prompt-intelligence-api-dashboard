import { useEffect, useState } from "react"
import { getActivity } from "../api"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

export default function ActivityChart({ refreshKey }: { refreshKey: any}){

  const [data,setData] = useState([])

  useEffect(()=>{
    getActivity().then(setData)
  },[refreshKey])

  return(
    <div className="card">

      <h3>Prompt Activity</h3>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <defs>

            <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>

          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#334155"/>

          <XAxis dataKey="date" stroke="#94a3b8"/>
          <YAxis stroke="#94a3b8"/>

          <Tooltip />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r:5 }}
            animationDuration={800}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  )
}