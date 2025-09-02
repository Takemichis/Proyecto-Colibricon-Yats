import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Inicio from "./Componentes/Inicio.jsx"

function App() {
  const [activeSection, setActiveSection] = useState("Inicio");
  return (
    <>
    <div>
      {activeSection === "Inicio" &&
        <Inicio />
      }
    </div>
    </>
  )
}

export default App;