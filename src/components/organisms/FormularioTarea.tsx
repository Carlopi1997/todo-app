import type { Tarea } from '../../types'
import { useState } from 'react'

interface Props {
  onAdd: (tarea: Tarea) => void
}


function FormularioTarea({ onAdd }: Props) {
  const [titulo, setTitulo] = useState<string>("")
  const [prioridad, setPrioridad] = useState<Tarea['prioridad']>('baja')

    const handleAdd = () => {
    if (titulo.trim() === '') return

    const nuevaTarea: Tarea = {
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      completada: false,
      prioridad,
      fechaCreacion: new Date().toISOString().split('T')[0]
    }

    onAdd(nuevaTarea)
    setTitulo('')
    setPrioridad('baja')
  }


  return (
    <div className="bg-card-bg border border-border rounded-xl p-4 flex gap-3 mb-6">
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Nueva tarea..."
        className="flex-1 bg-input-bg border border-border rounded-md px-3 py-2 text-sm text-white placeholder:text-gray-600 outline-none"
      />
      <select
        value={prioridad}
        onChange={(e) => setPrioridad(e.target.value as Tarea['prioridad'])}
        className="bg-input-bg border border-border rounded-md px-3 py-2 text-sm text-gray-400 outline-none cursor-pointer w-fit">
        <option value="alta">Alta</option>
        <option value="media">Media</option>
        <option value="baja">Baja</option>
      </select>
      <button
        onClick={handleAdd}
        className="bg-accent text-white rounded-md px-4 py-2 text-sm font-medium"
      >
        + Añadir
      </button>
    </div>
  )
}

export default FormularioTarea