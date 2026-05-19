export interface Tarea {
  id: string
  titulo: string
  completada: boolean
  prioridad: "baja" | "media" | "alta"
  fechaCreacion: string
}