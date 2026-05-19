type Prioridad = 'alta' | 'media' | 'baja'

const badgeClases: Record<Prioridad, string> = {
  alta:  'bg-priority-alta-bg text-priority-alta-text',
  media: 'bg-priority-media-bg text-priority-media-text',
  baja:  'bg-priority-baja-bg text-priority-baja-text',
}

interface Props {
  prioridad: Prioridad
}

function Badge({ prioridad }: Props) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeClases[prioridad]}`}>
      {prioridad}
    </span>
  )
}

export default Badge