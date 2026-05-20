import { useContext, useState } from 'react';
import { AuthContext } from '@/context/authContext.js';
import { Bell, Search, LayoutDashboard, BarChart3, Settings, User } from 'lucide-react';
import { KanbanColumn } from './KanbanColumn';
import { DragDropContext } from '@hello-pangea/dnd';
import { initialColumns } from '@/mock/tasksData';
import { CreateTaskModal } from './CreateTaskModal';

export const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const columns = ['To Do', 'In Progress', 'Review', 'Done'];

  const [columnData, setColumnData] = useState(initialColumns);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index)
      return;

    const startColumnTasks = Array.from(columnData[source.droppableId]);
    const finishColumnTasks = Array.from(columnData[destination.droppableId]);

    if (source.droppableId === destination.droppableId) {
      const [movedTask] = startColumnTasks.splice(source.index, 1);
      startColumnTasks.splice(destination.index, 0, movedTask);

      setColumnData({
        ...columnData,
        [source.droppableId]: startColumnTasks,
      });
      return;
    }

    const [movedTask] = startColumnTasks.splice(source.index, 1);
    finishColumnTasks.splice(destination.index, 0, movedTask);

    setColumnData({
      ...columnData,
      [source.droppableId]: startColumnTasks,
      [destination.droppableId]: finishColumnTasks,
    });
  };

  const handleTaskSubmit = (taskData) => {
    console.log('Новая задача сохранена на Dashboard:', taskData);
  };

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
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium">
                AM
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
              {Object.entries(columnData).map(([columnTitle, tasks]) => (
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
