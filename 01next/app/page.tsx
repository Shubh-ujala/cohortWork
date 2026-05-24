import TodoDashboard from "@/components/todo-dashboard";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_32%)]" />
      <div className="absolute left-[-8rem] top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute right-[-6rem] top-1/2 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
        <section className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
            Next.js app router demo
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            A small dark todo UI powered by your API routes.
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            This page is rendered on the server, while the interactive todo dashboard runs on the
            client and talks to <span className="text-cyan-200">/api/todos</span> and
            <span className="text-cyan-200"> /api/todos/[id]</span> for list, create, update, and delete.
          </p>
        </section>

        <TodoDashboard />
      </div>
    </main>
  );
}
