import TarjetaTarea from './components/molecules/TarjetaTarea'

function App() {
  return (
    <div className="bg-app-bg min-h-screen p-8">
      <TarjetaTarea
        tarea={{
          id: "1",
          titulo: "Aprender TypeScript",
          completada: false,
          prioridad: "alta",
          fechaCreacion: "2026-04-25"
        }}
        onCompletar={() => console.log("completar")}
        onEliminar={() => console.log("eliminar")}
      />
    </div>
  )
}

export default App