import { useEffect, useState } from "react"
import { getCategories } from "../api"
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts"

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C']

interface CategoryChartProps {
  refreshKey: any
}

export default function CategoryChart({ refreshKey }: CategoryChartProps){

  const [data,setData] = useState([])

  useEffect(()=>{
    getCategories().then(setData)
  },[refreshKey])

  return(
   <div className="card">

      <h3>Prompt Categories</h3>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="count"
            nameKey="category"
            outerRadius={100}
            label
            animationDuration={800}
          >

            {data.map((entry,index)=>(
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}

          </Pie>

          <Tooltip/>

        </PieChart>

      </ResponsiveContainer>

    </div>

  )
}