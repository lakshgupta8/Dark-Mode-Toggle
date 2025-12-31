import { Trash2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Todo } from '../hooks/useTodos';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -10 }}
            whileHover={{ scale: 1.01 }}
            className="group relative flex items-center gap-3 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md dark:shadow-none p-4 border border-slate-100 dark:border-slate-700/50 rounded-xl transition-all duration-200"
        >
            <button
                onClick={() => onToggle(todo.id)}
                className={`
          shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200
          ${todo.completed
                        ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-600'
                        : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-400'
                    }
        `}
            >
                <AnimatePresence>
                    {todo.completed && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            <Check size={14} className="text-white" strokeWidth={3} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>

            <span
                className={`
          grow text-lg transition-colors duration-200 truncate
          ${todo.completed
                        ? 'text-slate-400 dark:text-slate-500 line-through'
                        : 'text-slate-700 dark:text-slate-200'}
        `}
            >
                {todo.text}
            </span>

            <motion.button
                onClick={() => onDelete(todo.id)}
                className="hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 focus:opacity-100 group-hover:opacity-100 p-2 rounded-lg text-red-500 dark:text-red-400 transition-all duration-200"
                aria-label="Delete todo"
            >
                <Trash2 size={20} />
            </motion.button>
        </motion.div>
    );
}
