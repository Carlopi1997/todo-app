import type { Tarea } from '../../types'
import Button from '../atoms/Button'
import Badge from '../atoms/Badge'

interface Props {
  tarea: Tarea
  onCompletar: () => void
  onEliminar: () => void
}

function TarjetaTarea({ tarea, onCompletar, onEliminar }: Props) {
  const tituloClases = tarea.completada
    ? 'text-sm font-medium text-gray-500 line-through'
    : 'text-sm font-medium text-white'
    
  return (
    <div className="flex items-center gap-3 bg-card-bg border border-border rounded-xl p-4">

      <div className="flex-1">
        <p className={tituloClases}>{tarea.titulo}</p>
        <div className="flex items-center gap-2 mt-1">
          <Badge prioridad={tarea.prioridad} />
          <span className="text-xs text-gray-600">{tarea.fechaCreacion}</span>
        </div>
      </div>

      <div className="flex gap-1.5">
        <Button onClick={onCompletar} variant={tarea.completada ? 'deshacer' : 'completar'}>
          {tarea.completada ? 'Deshacer' : 'Completar'}
        </Button>
        <Button onClick={onEliminar} variant={'eliminar'}>
          Eliminar
        </Button>
      </div>
    </div>
  )
}

export default TarjetaTarea