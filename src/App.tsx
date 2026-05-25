import { useState, useEffect } from 'react'
import type { Tarea, FiltroEstado, FiltroPrioridad } from './types'

import ListaTareas from './components/organisms/ListaTareas'
import FormularioTarea from './components/organisms/FormularioTarea'
import Filtros from './components/organisms/Filtros'
import Stats from './components/organisms/Stats'

function App() {
  const [tareas, setTareas] = useState<Tarea[]>(() => {
    const guardadas = localStorage.getItem('tareas')
    return guardadas ? JSON.parse(guardadas) : []
  })
  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas))
  }, [tareas])

  const completarTarea = (id: string) => {
    setTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ))
  }

  const eliminarTarea = (id: string) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }

  const addTarea = (tarea: Tarea) => {
    setTareas([...tareas, tarea])
  }

  // Estado separado para los filtros
const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>('todas')
const [filtroPrioridad, setFiltroPrioridad] = useState<FiltroPrioridad>('todas')

// Las tareas filtradas se calculan al vuelo
  const tareasFiltradas = tareas
    .filter(tarea => filtroEstado === 'todas' || tarea.completada === (filtroEstado === 'completadas'))
    .filter(tarea => filtroPrioridad === 'todas' || tarea.prioridad === filtroPrioridad)

  const handleCambiarEstado = (estado: FiltroEstado) => {
    setFiltroEstado(estado)
  }

  const handleCambiarPrioridad = (prioridad: FiltroPrioridad) => {
    setFiltroPrioridad(prioridad)
  }

  return (
    <div className="min-h-screen bg-app-bg p-8">
      <h1 className="text-white text-2xl font-medium mb-6">Mis tareas</h1>
      <FormularioTarea onAdd={addTarea} />
      <Stats tareas={tareas} />
      <h2 className="text-white text-lg font-medium mb-4">Filtros:</h2>
      <Filtros 
        filtroEstado={filtroEstado}
        filtroPrioridad={filtroPrioridad}
        onCambiarPrioridad={handleCambiarPrioridad}
        onCambiarEstado={handleCambiarEstado}
      />
      <ListaTareas
        tareas={tareasFiltradas}
        onCompletar={completarTarea}
        onEliminar={eliminarTarea}
      />
    </div>
  )
}

export default App