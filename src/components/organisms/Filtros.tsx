import type { FiltroEstado, FiltroPrioridad } from '../../types'
import { OPCIONES_ESTADO, OPCIONES_PRIORIDAD } from '../../types'

interface Props {
  filtroEstado: FiltroEstado
  filtroPrioridad: FiltroPrioridad
  onCambiarEstado: (estado: FiltroEstado) => void
  onCambiarPrioridad: (prioridad: FiltroPrioridad) => void
}

const btnBase = 'rounded-md px-4 py-2 text-sm cursor-pointer'
const btnActivo = `${btnBase} bg-accent text-white font-medium`
const btnInactivo = `${btnBase} border border-border text-gray-500`

function Filtros({ filtroEstado, filtroPrioridad, onCambiarEstado, onCambiarPrioridad }: Props) {
  return (
    <div className="bg-card-bg border border-border rounded-xl p-4 flex gap-3 mb-6 flex-wrap">
      {OPCIONES_ESTADO.map((opcion) => (
        <button
          key={opcion}
          onClick={() => onCambiarEstado(opcion)}
          className={opcion === filtroEstado ? btnActivo : btnInactivo}
        >
          {opcion}
        </button>
      ))}
      <div className="w-px bg-border mx-1" />
      {OPCIONES_PRIORIDAD.map((opcion) => (
        <button
          key={opcion}
          onClick={() => onCambiarPrioridad(opcion)}
          className={opcion === filtroPrioridad ? btnActivo : btnInactivo}
        >
          {opcion}
        </button>
      ))}
    </div>
  )
}

export default Filtros