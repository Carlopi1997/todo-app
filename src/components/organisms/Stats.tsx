import type { Tarea } from '../../types'

interface Props {
  tareas: Tarea[],
}

function Stats({ tareas }: Props) {
  const total = tareas.length
  const completadas = tareas.filter(t => t.completada).length
  const pendientes = tareas.filter(t => !t.completada).length

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-card-bg border border-border rounded-xl p-4 text-center">
        <p className="text-2xl font-medium text-white">{total}</p>
        <p className="text-xs text-gray-500 mt-1">total</p>
      </div>
      <div className="bg-card-bg border border-border rounded-xl p-4 text-center">
        <p className="text-2xl font-medium text-white">{pendientes}</p>
        <p className="text-xs text-gray-500 mt-1">pendientes</p>
      </div>
      <div className="bg-card-bg border border-border rounded-xl p-4 text-center">
        <p className="text-2xl font-medium text-white">{completadas}</p>
        <p className="text-xs text-gray-500 mt-1">completadas</p>
      </div>
    </div>
  )
}

export default Stats