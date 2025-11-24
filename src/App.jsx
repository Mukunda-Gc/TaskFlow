import KanbanBoard from './components/KanbanBoard'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            TaskFlow
          </h1>
        </div>
      </header>

      <main className="flex-1">
        <KanbanBoard />
      </main>
    </div>
  )
}

export default App
