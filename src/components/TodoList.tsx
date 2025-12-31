import { AnimatePresence } from 'framer-motion';
import { type Todo } from '../hooks/useTodos';
import { TodoItem } from './TodoItem';

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
    if (todos.length === 0) {
        return (
            <div className="flex flex-col justify-center items-center py-12 text-slate-400 dark:text-slate-600 text-center">
                <p className="font-medium text-lg">No tasks yet</p>
                <p className="text-sm">Add a task to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 w-full">
            <AnimatePresence mode='popLayout'>
                {todos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
