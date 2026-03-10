const API = "http://127.0.0.1:8000"

export const getStats = async () => {
  const res = await fetch(`${API}/stats`)
  return res.json()
}

export const getActivity = async () => {
  const res = await fetch(`${API}/activity`)
  return res.json()
}

export const getSentiment = async () => {
  const res = await fetch(`${API}/sentiment`)
  return res.json()
}

export const getCategories = async () => {
  const res = await fetch(`${API}/categories`)
  return res.json()
}

export const getKeywords = async () => {
  const res = await fetch(`${API}/keywords`)
  return res.json()
}

export const savePrompt = async (prompt:string) => {
  const res = await fetch(`${API}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt })
  })
  return res.json()
}