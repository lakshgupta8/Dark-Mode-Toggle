import { useState, type KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface TodoInputProps {
    onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
    const [text, setText] = useState('');

    const handleAdd = () => {
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    };

    return (
        <div className="relative w-full">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What needs to be done?"
                className="bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 px-4 py-4 border-2 border-transparent focus:border-blue-500 dark:focus:border-blue-400 rounded-xl outline-none w-full text-slate-900 dark:text-slate-100 text-lg transition-colors duration-300 placeholder-slate-400 dark:placeholder-slate-500"
            />
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAdd}
                disabled={!text.trim()}
                className="top-2 right-2 bottom-2 absolute flex justify-center items-center bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-50 rounded-lg aspect-square text-white transition-colors duration-200 disabled:cursor-not-allowed"
            >
                <Plus size={24} />
            </motion.button>
        </div>
    );
}
