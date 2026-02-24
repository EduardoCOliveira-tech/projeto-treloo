import Board from "@/components/Board";
import { ClientOnly } from "@/components/ClientOnly";
import { LayoutDashboard } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-800">
      {/* Header */}
      <header className="px-6 py-4 bg-slate-900/50 backdrop-blur-md border-b border-white/10 flex items-center gap-3 shrink-0">
        <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
          <LayoutDashboard size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">
            Meu Kanban
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            Gerenciamento de Metas e Tarefas
          </p>
        </div>
      </header>

      {/* Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-6 custom-scrollbar">
        <ClientOnly>
          <Board />
        </ClientOnly>
      </div>
    </main>
  );
}
