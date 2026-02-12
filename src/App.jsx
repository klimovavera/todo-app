import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import HomePage from './pages/HomePage';
import StatisticsPage from './pages/StatisticsPage';

function App() {
  return (
    <BrowserRouter>
      <TodoProvider>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-white shadow-sm mb-8">
            <div className="max-w-4xl mx-auto px-4">
              <div className="flex space-x-8">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `py-4 px-2 ${isActive ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`
                  }
                >
                  Список задач
                </NavLink>
                <NavLink 
                  to="/statistics" 
                  className={({ isActive }) => 
                    `py-4 px-2 ${isActive ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`
                  }
                >
                  Статистика
                </NavLink>
              </div>
            </div>
          </nav>
          
          <main className="max-w-4xl mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/statistics" element={<StatisticsPage />} />
            </Routes>
          </main>
        </div>
      </TodoProvider>
    </BrowserRouter>
  );
}

export default App;
