import type { Tarea } from '../../types'
import TarjetaTarea from '../molecules/TarjetaTarea'

interface Props {
  tareas: Tarea[]
  onCompletar: (id: string) => void
  onEliminar:  (id: string) => void
}

function ListaTareas({ tareas, onCompletar, onEliminar }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {tareas.length > 0 ? (
        tareas.map((tarea) => (
          <TarjetaTarea
            key={tarea.id}
            tarea={tarea}
            onCompletar={() => onCompletar(tarea.id)}
            onEliminar={() => onEliminar(tarea.id)}
          />
        ))
      ) : (
        <p className="text-gray-500 text-sm text-center">No hay tareas pendientes</p>
      )}
    </div>
  )
}

export default ListaTareas