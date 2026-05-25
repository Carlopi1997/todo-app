export interface Tarea {
  id: string
  titulo: string
  completada: boolean
  prioridad: "baja" | "media" | "alta"
  fechaCreacion: string
}

export const OPCIONES_ESTADO = ['todas', 'pendientes', 'completadas'] as const
export const OPCIONES_PRIORIDAD = ['todas', 'alta', 'media', 'baja'] as const

export type FiltroEstado = typeof OPCIONES_ESTADO[number]
export type FiltroPrioridad = typeof OPCIONES_PRIORIDAD[number]