import { useEffect, useState } from "react"
import { getKeywords } from "../api"

interface Keyword {
  word: string
  count: number
}

export default function KeywordList({refreshKey}: {refreshKey: any}){

  const [keywords,setKeywords] = useState<Keyword[]>([])

  useEffect(()=>{

    getKeywords().then(data=>{
      setKeywords(data.keywords)
    })

  },[refreshKey])

  return(

    <div className="card">

      <h3>Top Keywords</h3>

      <ul>

        {keywords.map((k,i)=>(
          <li key={i}>
            {k.word} ({k.count})
          </li>
        ))}

      </ul>

    </div>

  )
}