import { useEffect, useState } from "react"

interface Prompt {
  id: number
  prompt: string
  category: string
  sentiment: string
  date: string
}

export default function Prompts(){

  const [prompts,setPrompts] = useState<Prompt[]>([])
  const [search,setSearch] = useState("")

  const loadPrompts = async () => {

    const res = await fetch(
      `http://127.0.0.1:8000/prompts?search=${search}`
    )

    const data = await res.json()

    setPrompts(data)
  }

  useEffect(()=>{
    loadPrompts()
  },[])

  const handleSearch = () => {
    loadPrompts()
  }

  const exportCSV = () => {
    window.open("http://127.0.0.1:8000/export")
  }

  return(

    <div className="card">

      <h2>Prompt History</h2>

      <div className="search-bar">

        <input
          placeholder="Search prompts..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>

        <button onClick={exportCSV}>
          Export CSV
        </button>

      </div>

      <table>

        <thead>
          <tr>
            <th>Prompt</th>
            <th>Category</th>
            <th>Sentiment</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {prompts.map(p=>(
            <tr key={p.id}>
              <td>{p.prompt}</td>
              <td>{p.category}</td>
              <td>{p.sentiment}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  )

}