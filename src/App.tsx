import { ThemeToggle } from './components/ThemeToggle';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { useTodos } from './hooks/useTodos';

function App() {
    const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

    return (
        <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-900 px-4 sm:px-0 py-10 w-full min-h-screen transition-colors duration-300">
            <div className="flex flex-col gap-8 w-full max-w-2xl">
                {/* Header */}
                <header className="flex justify-between items-center w-full">
                    <div>
                        <h1 className="font-bold text-slate-800 dark:text-slate-100 text-3xl tracking-tight">
                            Tasks
                        </h1>
                        <p className="mt-1 text-slate-500 dark:text-slate-400">
                            {todos.filter(t => !t.completed).length} remaining
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                {/* Input */}
                <section>
                    <TodoInput onAdd={addTodo} />
                </section>

                {/* List */}
                <section>
                    <TodoList
                        todos={todos}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                    />
                </section>

                {/* Footer/Info */}
                <footer className="mt-8 text-slate-400 dark:text-slate-600 text-sm text-center">
                    <p>Demonstrating Dark Mode implementation with React & Tailwind CSS</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
