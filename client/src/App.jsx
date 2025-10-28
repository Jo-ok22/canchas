import Inicio from './views/Inicio'
import './App.css'
import { Routes, Route } from "react-router-dom";

function App() {
 

  return (

      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
  )
}

export default App
