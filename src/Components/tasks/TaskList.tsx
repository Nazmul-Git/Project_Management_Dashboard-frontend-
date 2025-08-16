'use client';
import { useGetTasksQuery } from '@/lib/services/taskApi';
import { TaskPriority, TaskStatus } from '@/types/task';
import { useRouter } from 'next/navigation';

const priorityColors = {
  [TaskPriority.HIGH]: 'bg-red-100 text-red-800',
  [TaskPriority.MEDIUM]: 'bg-yellow-100 text-yellow-800',
  [TaskPriority.LOW]: 'bg-green-100 text-green-800',
};

const statusColors = {
  [TaskStatus.TODO]: 'bg-gray-100 text-gray-800',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
  [TaskStatus.DONE]: 'bg-green-100 text-green-800',
};

const TaskList = ({ projectId }: { projectId: string }) => {
  const router = useRouter();
  const { data: tasks, isLoading, error } = useGetTasksQuery(projectId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-lg border bg-white shadow-sm">
            <div className="p-6">
              <div className="h-6 w-3/4 rounded bg-gray-200 animate-pulse"></div>
            </div>
            <div className="px-6 pb-6 space-y-2">
              <div className="h-4 w-full rounded bg-gray-200 animate-pulse"></div>
              <div className="flex gap-2">
                <div className="h-4 w-20 rounded bg-gray-200 animate-pulse"></div>
                <div className="h-4 w-20 rounded bg-gray-200 animate-pulse"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4">Error loading tasks</div>;
  }

  return (
    <div className="space-y-4">
      {tasks?.map((task) => (
        <div 
          key={task.id} 
          className="rounded-lg border bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => router.push(`/projects/${projectId}/tasks/${task.id}`)}
        >
          <div className="p-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{task.title}</h3>
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[task.status]}`}>
                {task.status}
              </span>
            </div>
          </div>
          <div className="px-6 pb-6 space-y-2">
            <p className="text-sm text-gray-600 line-clamp-2">
              {task.description || 'No description'}
            </p>
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityColors[task.priority]}`}>
                {task.priority}
              </span>
              {task.assignedTo && (
                <div className="flex items-center space-x-2">
                  <div className="relative h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-600">
                      {task.assignedTo.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm">{task.assignedTo.username}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;