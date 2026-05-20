import { Draggable } from '@hello-pangea/dnd';

const priorityColors = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

export const TaskCard = ({ task, index }) => {
  const priorityKey = task.priority ? task.priority.toLowerCase() : 'medium';
  const draggableId = (task.id || task._id || `task-${index}`).toString();

  return (
    <Draggable draggableId={draggableId} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-lg border p-4 transition-all ${
            snapshot.isDragging
              ? 'border-indigo-500 shadow-xl shadow-indigo-100 rotate-2'
              : 'border-gray-200 hover:shadow-md'
          }`}
        >
          <h3 className="font-medium text-gray-900 mb-2">{task.title}</h3>
          <span
            className={`inline-block px-2 py-0.5 rounded text-xs font-medium border mb-3 ${priorityColors[priorityKey]}`}
          >
            {task.priority}
          </span>
          <p className="text-sm text-gray-600 mb-4">{task.description}</p>
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium">
              {task.user?.name?.substring(0, 2).toUpperCase() || 'U'}
            </div>
            <span className="text-xs text-gray-500">{task.deadline}</span>
          </div>
        </div>
      )}
    </Draggable>
  );
};
