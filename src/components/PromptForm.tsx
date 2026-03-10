import { useState } from "react"
import { savePrompt } from "../api"

export default function PromptForm({ onSaved }:any) {

  const [prompt,setPrompt] = useState("")

  const handleSubmit = async () => {

    if(!prompt) return

    await savePrompt(prompt)

    setPrompt("")

    if(onSaved){
      onSaved()
    }

  }

  return(

    <div className="card form">

      <h3>Add Prompt</h3>

      <input
        value={prompt}
        onChange={(e)=>setPrompt(e.target.value)}
        placeholder="Enter AI prompt"
      />

      <button onClick={handleSubmit}>
        Save
      </button>

    </div>

  )
}