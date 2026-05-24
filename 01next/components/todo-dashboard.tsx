'use client';

import { FormEvent, useEffect, useState, useTransition } from 'react';

type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

type TodosResponse = {
  success: boolean;
  data?: Todo[];
  error?: string;
};

type TodoResponse = {
  success: boolean;
  data?: Todo;
  error?: string;
};

export default function TodoDashboard() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const loadTodos = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/todos', { cache: 'no-store' });
        const payload = (await response.json()) as TodosResponse;

        if (!response.ok || !payload.success) {
          throw new Error(payload.error || 'Failed to load todos');
        }

        setTodos(payload.data ?? []);
        setError(null);
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Failed to load todos');
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  const addTodo = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextTitle = title.trim();
    if (!nextTitle) {
      setError('Add a title before saving');
      return;
    }

    try {
      setError(null);
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: nextTitle }),
      });

      const payload = (await response.json()) as TodoResponse;

      if (!response.ok || !payload.success || !payload.data) {
        throw new Error(payload.error || 'Failed to create todo');
      }

      setTodos((currentTodos) => [payload.data as Todo, ...currentTodos]);
      setTitle('');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Failed to create todo');
    }
  };

  const toggleTodo = (todo: Todo) => {
    startTransition(async () => {
      try {
        setError(null);
        const response = await fetch(`/api/todos/${todo.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ completed: !todo.completed }),
        });

        const payload = (await response.json()) as TodoResponse;

        if (!response.ok || !payload.success || !payload.data) {
          throw new Error(payload.error || 'Failed to update todo');
        }

        setTodos((currentTodos) =>
          currentTodos.map((currentTodo) =>
            currentTodo.id === todo.id ? payload.data as Todo : currentTodo
          )
        );
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Failed to update todo');
      }
    });
  };

  const deleteTodo = (id: string) => {
    startTransition(async () => {
      try {
        setError(null);
        const response = await fetch(`/api/todos/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          const payload = (await response.json()) as Partial<TodoResponse>;
          throw new Error(payload.error || 'Failed to delete todo');
        }

        setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Failed to delete todo');
      }
    });
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
            Live todos
          </p>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            A small dark dashboard backed by your API routes.
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            The page shell is rendered on the server, while this dashboard runs on the client to
            create, update, and delete todos through <span className="text-cyan-200">/api/todos</span>.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm text-slate-300 sm:min-w-[18rem]">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-center">
            <div className="text-2xl font-semibold text-white">{todos.length}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">Total</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-center">
            <div className="text-2xl font-semibold text-emerald-300">{completedCount}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">Done</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-center">
            <div className="text-2xl font-semibold text-amber-300">{pendingCount}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">Open</div>
          </div>
        </div>
      </div>

      <form onSubmit={addTodo} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Write a new todo"
          className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
        />
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Add todo
        </button>
      </form>

      {error ? (
        <p className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </p>
      ) : null}

      <div className="mt-6">
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-2xl border border-white/10 bg-slate-950/60" />
            ))}
          </div>
        ) : todos.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-slate-950/40 px-6 py-10 text-center text-slate-400">
            No todos yet. Add one to see the list fill up.
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {todos.map((todo) => (
              <article
                key={todo.id}
                className="group rounded-3xl border border-white/10 bg-slate-950/65 p-4 transition hover:border-cyan-400/30 hover:bg-slate-950/80"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTodo(todo)}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                      todo.completed
                        ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                        : 'border-white/20 bg-transparent text-transparent hover:border-cyan-300/70'
                    }`}
                    aria-label={todo.completed ? 'Mark todo as incomplete' : 'Mark todo as complete'}
                  >
                    ✓
                  </button>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`text-base font-medium transition ${
                        todo.completed ? 'text-slate-500 line-through' : 'text-white'
                      }`}
                    >
                      {todo.title}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500">
                      {todo.completed ? 'Completed' : 'Pending'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
