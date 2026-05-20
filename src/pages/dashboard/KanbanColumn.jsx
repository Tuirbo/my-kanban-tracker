import { Droppable } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';

export const KanbanColumn = ({ title, tasks, onAddTask }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 min-h-[600px] flex flex-col border border-gray-200/60">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-900">{title}</h2>
        <span className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={title}>
        {(provided, snapshot) => (
          <div
            className={`space-y-3 flex-1 overflow-y-auto transition-colors ${
              snapshot.isDraggingOver ? 'bg-indigo-50/50 rounded-lg' : ''
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.length === 0 ? (
              <div className="h-full border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center p-4">
                <span className="text-sm text-gray-400 italic">Нет задач</span>
              </div>
            ) : (
              tasks.map((task, index) => (
                // Важно: передаем index для Draggable
                <TaskCard key={task.id || task._id || `task-${index}`} task={task} index={index} />
              ))
            )}
            {/* placeholder нужен, чтобы колонка не "схлопывалась" при вытаскивании карточки */}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <button
        className="mt-3 text-gray-500 hover:text-gray-700 hover:bg-gray-200/50 p-2 rounded-lg text-left text-sm transition-colors flex items-center gap-2"
        onClick={onAddTask}
      >
        <span>+ Добавить задачу</span>
      </button>
    </div>
  );
};
