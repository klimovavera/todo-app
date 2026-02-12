import { useTodos } from '../context/TodoContext';

export default function StatisticsPage() {
  const { todos } = useTodos();
  
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = total - completed;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Статистика</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Всего задач</p>
          <p className="text-3xl font-bold">{total}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Выполнено</p>
          <p className="text-3xl font-bold text-green-600">{completed}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">Активные</p>
          <p className="text-3xl font-bold text-yellow-600">{active}</p>
        </div>
      </div>
      
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Прогресс</h2>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <p className="text-right mt-2">{percent}% выполнено</p>
      </div>
    </div>
  );
}