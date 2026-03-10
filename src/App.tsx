import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Prompts from "./pages/Prompts"

import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <aside className="sidebar">
          <h2>Prompt AI</h2>

          <nav>
            <NavLink 
              to="/" 
              end  // ensures exact match for root
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Dashboard
            </NavLink>

            <NavLink 
              to="/prompts" 
              className={({ isActive }) => isActive ? "active-link" : ""}
            >
              Prompts
            </NavLink>
          </nav>

        </aside>

        <main className="main">
          <header className="header">
            <h1>AI Prompt Intelligence Dashboard</h1>
          </header>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/prompts" element={<Prompts />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App