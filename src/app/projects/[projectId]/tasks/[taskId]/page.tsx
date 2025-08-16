import { notFound } from 'next/navigation';
import { TaskStatus, TaskPriority } from '@/types/task';
import { useGetTaskQuery } from '@/lib/services/taskApi';

export default function TaskDetailPage({
  params,
}: {
  params: { projectId: string; taskId: string };
}) {
  const { data: task, error, isLoading } = useGetTaskQuery({
    projectId: params.projectId,
    taskId: params.taskId,
  });

  if (isLoading) return <div className="p-4">Loading task...</div>;
  if (error || !task) notFound();

  // Helper components
  const StatusBadge = ({ status }: { status: TaskStatus }) => {
    const statusMap = {
      todo: { label: 'To Do', color: 'bg-gray-100 text-gray-800' },
      progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
      done: { label: 'Done', color: 'bg-green-100 text-green-800' },
    };
    return (
      <span className={`px-3 py-1 text-xs font-medium rounded-full ${statusMap[status].color}`}>
        {statusMap[status].label}
      </span>
    );
  };

  const PriorityBadge = ({ priority }: { priority: TaskPriority }) => {
    const priorityMap = {
      high: { label: 'High', color: 'bg-red-100 text-red-800' },
      medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'Low', color: 'bg-green-100 text-green-800' },
    };
    return (
      <span className={`px-3 py-1 text-xs font-medium rounded-full ${priorityMap[priority].color}`}>
        {priorityMap[priority].label}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        {/* Task Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
              <div className="mt-2 flex items-center gap-2">
                <StatusBadge status={task.status} />
                <PriorityBadge priority={task.priority} />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50">
                Edit
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                Back to Project
              </button>
            </div>
          </div>
        </div>

        {/* Task Content */}
        <div className="p-6">
          {/* Description */}
          {task.description && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-line">{task.description}</p>
            </div>
          )}

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Project</h3>
              <p className="text-gray-900">
                {typeof task.project === 'object' ? task.project.name : 'Project'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Assigned To</h3>
              <p className="text-gray-900">
                {typeof task.assignedTo === 'object'
                  ? task.assignedTo.username
                  : 'Unassigned'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Created At</h3>
              <p className="text-gray-900">{formatDate(task.createdAt)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
              <p className="text-gray-900">{formatDate(task.updatedAt)}</p>
            </div>
          </div>

          {/* Task Activity */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-medium text-gray-500 mb-4">Activity</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs">SY</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">System</p>
                  <p className="text-sm text-gray-500">Task created</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(task.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}