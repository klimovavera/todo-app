import { AnimatePresence } from 'framer-motion';
import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos } = useTodos();

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>Список дел пуст</p>
        <p className="text-sm mt-2">Добавьте первую задачу!</p>
      </div>
    );
  }

  return (
    <ul>
      <AnimatePresence>
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </ul>
  );
}