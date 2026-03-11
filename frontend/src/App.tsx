import { useState, useEffect } from 'react'
import Panel from './Componentes/Panel'
import Titulo from './Componentes/Titulo'
import Formulario from './Componentes/Formulario'
import Lista from './Componentes/Lista'
import './App.css'

type Alumno = {
  id: number
  nombre: string
  grupo: string
}

function App() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([])

  useEffect(() => {
    fetch('/api/items')
      .then((res) => res.json())
      .then((data) => setAlumnos(data))
  }, [])

  const agregarAlumno = (nuevo: { nombre: string; grupo: string }) => {
    fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    })
      .then((res) => res.json())
      .then((item) => setAlumnos((prev) => [...prev, item]))
  }

  return (
    <Panel>
      <Titulo texto="Registro de alumnos" />
      <Formulario onAgregar={agregarAlumno} />
      <Lista items={alumnos} />
    </Panel>
  )
}

export default App
