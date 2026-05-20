import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '@/context/authContext.js';
import { Bell, Search, LayoutDashboard, BarChart3, Settings, User, LogOut } from 'lucide-react';
import { KanbanColumn } from './KanbanColumn';
import { DragDropContext } from '@hello-pangea/dnd';
import toast from 'react-hot-toast';
import { CreateTaskModal } from './CreateTaskModal';
import api from '@/service/api.js';

export const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [columnsData, setColumnsData] = useState({
    'To Do': [],
    'In Progress': [],
    Review: [],
    Done: [],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tasks');

        setColumnsData({
          'To Do': response.data.todo || [],
          'In Progress': response.data.in_progress || [],
          Review: response.data.review || [],
          Done: response.data.done || [],
        });
      } catch (error) {
        console.error('Ошибка при загрузке задач:', error);
        toast.error('Не удалось загрузить задачи с сервера');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

 const onDragEnd = async (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const startColumnTasks = Array.from(columnsData[source.droppableId]);
    const finishColumnTasks = Array.from(columnsData[destination.droppableId]);

    // Создаем копию состояния для изменений
    let updatedColumns = { ...columnsData };

    if (source.droppableId === destination.droppableId) {

      const [movedTask] = startColumnTasks.splice(source.index, 1);
      startColumnTasks.splice(destination.index, 0, movedTask);
      updatedColumns[source.droppableId] = startColumnTasks;
    } else {
      const [movedTask] = startColumnTasks.splice(source.index, 1);
            movedTask.status = destination.droppableId;
      
      finishColumnTasks.splice(destination.index, 0, movedTask);
      updatedColumns[source.droppableId] = startColumnTasks;
      updatedColumns[destination.droppableId] = finishColumnTasks;
    }

    setColumnsData(updatedColumns);

    const reorderPayload = [];

    const columnToStatus = {
      'To Do': 'todo',
      'In Progress': 'in_progress',
      Review: 'review',
      Done: 'done'
    };

    updatedColumns[source.droppableId].forEach((task, index) => {
      reorderPayload.push({
        id: task._id || task.id, // Поддерживаем MongoDB _id
        order: index,
        status: columnToStatus[source.droppableId]
      });
    });

    if (source.droppableId !== destination.droppableId) {
      updatedColumns[destination.droppableId].forEach((task, index) => {
        reorderPayload.push({
          id: task._id || task.id,
          order: index,
          status: columnToStatus[destination.droppableId]
        });
      });
    }

    try {
      await api.put('/tasks/reorder', reorderPayload);
    } catch (error) {
      console.error('Ошибка сохранения порядка задач:', error);
      toast.error('Сбой синхронизации с сервером. Перезагрузите страницу.');
    }
  }

  const handleTaskSubmit = async (taskData) => {
    try {
      const payload = {
        title: taskData.taskTitle,
        description: taskData.description,
        status: 'todo',
        priority: taskData.priority || 'Medium',
        deadline: taskData.dueDate ? new Date(taskData.dueDate).toISOString() : undefined
      };

      const response = await api.post('/tasks', payload);

      setColumnsData(prev => ({
        ...prev,
        'To Do': [...prev['To Do'], response.data]
      }));

      toast.success('Задача успешно создана');
    } catch (error) {
      console.error('Ошибка при создании задачи:', error);
      toast.error('Не удалось создать задачу');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="size-full flex bg-gray-100 min-h-screen">
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-6">
          <h1 className="font-bold text-xl text-gray-900">TaskFlow</h1>
        </div>
        <nav className="flex-1 px-4">
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-white bg-indigo-600 rounded-lg mb-1"
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg mb-1"
          >
            <BarChart3 size={20} />
            <span className="font-medium">Analytics</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg mb-1"
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg mb-1 cursor-pointer text-left"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg mb-1"
          >
            <User size={20} />
            <span className="font-medium">Profile</span>
          </a>
        </nav>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-200 px-8 py-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search tasks, projects, or team members..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-4 ml-6">
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium">
                {user?.username?.substring(0, 2).toUpperCase() || 'U'}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Project Board</h2>
            <p className="text-gray-600">Track and manage your team's tasks</p>
          </div>

          <DragDropContext onDragEnd={onDragEnd}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {Object.entries(columnsData).map(([columnTitle, tasks]) => (
                <KanbanColumn
                  key={columnTitle}
                  title={columnTitle}
                  tasks={tasks}
                  onAddTask={() => setIsModalOpen(true)}
                />
              ))}
            </div>
          </DragDropContext>
        </div>
        <CreateTaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleTaskSubmit}
        />
      </div>
    </div>
  );
};
