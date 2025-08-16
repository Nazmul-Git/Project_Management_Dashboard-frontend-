import { useUpdateTaskMutation } from '@/lib/services/taskApi';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Task } from '@/lib/services/taskApi';

const statusColumns = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

export default function TaskBoard({ tasks }: { tasks: Task[] }) {
  const [updateTask] = useUpdateTaskMutation();

  const onDragEnd = (result) => {
    if (!result.destination) return;
    
    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;
    
    updateTask({ id: taskId, status: newStatus });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(statusColumns).map(([status, title]) => (
          <div key={status} className="bg-gray-100 rounded-lg p-4">
            <h3 className="font-bold mb-4">{title}</h3>
            <Droppable droppableId={status}>
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {tasks
                    .filter((task) => task.status === status)
                    .map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="bg-white p-3 mb-3 rounded shadow"
                          >
                            <h4>{task.title}</h4>
                            <p className="text-sm text-gray-600">{task.description}</p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}