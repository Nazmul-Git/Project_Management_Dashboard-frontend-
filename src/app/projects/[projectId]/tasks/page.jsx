'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  useGetTasksQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useDeleteTaskMutation
} from '@/lib/services/taskApi';
import { useGetProjectQuery } from '@/lib/services/projectApi';
import { TaskStatus, TaskPriority, CreateTaskDto, UpdateTaskDto, Task } from '../../../../types/task';


export default function ProjectTasksPage({ params }) {
  const router = useRouter();

  const [newTaskData, setNewTaskData] = useState < newTaskData > ({
    title: '',
    description: '',
    priority: TaskPriority.MEDIUM
  });
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState < string | null > (null);
  const [editTaskData, setEditTaskData] = useState < UpdateTaskDto > ({
    title: '',
    description: '',
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM
  });

  // Fetch project and tasks
  const { data: project, isLoading: isLoadingProject } = useGetProjectQuery(params.projectId);
  const { data: tasks = [], isLoading: isLoadingTasks } = useGetTasksQuery(params.projectId);

  // Task mutations
  const [createTask] = useCreateTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [updateTaskStatus] = useUpdateTaskStatusMutation();
  const [deleteTask] = useDeleteTaskMutation();

  // Handle create task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask({
        projectId: params.projectId,
        task: {
          title: newTaskData.title,
          description: newTaskData.description,
          priority: newTaskData.priority
        }
      }).unwrap();
      setNewTaskData({
        title: '',
        description: '',
        priority: TaskPriority.MEDIUM
      });
      setShowCreateForm(false);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  // Handle update task
  const handleUpdateTask = async (e) => {
    e.preventDefault();
    if (!editingTaskId) return;

    try {
      await updateTask({
        projectId: params.projectId,
        taskId: editingTaskId,
        changes: editTaskData
      }).unwrap();
      setEditingTaskId(null);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  // Handle delete task
  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask({
        projectId: params.projectId,
        taskId
      }).unwrap();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  // Handle status change
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskStatus({
        projectId: params.projectId,
        taskId,
        status: newStatus
      }).unwrap();
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  // Set edit data when editing
  useEffect(() => {
    if (editingTaskId) {
      const taskToEdit = tasks.find((task) => task.id === editingTaskId);
      if (taskToEdit) {
        setEditTaskData({
          title: taskToEdit.title,
          description: taskToEdit.description || '',
          status: taskToEdit.status,
          priority: taskToEdit.priority
        });
      }
    }
  }, [editingTaskId, tasks]);

  if (isLoadingProject) return <div className="p-4">Loading project...</div>;
  if (isLoadingTasks) return <div className="p-4">Loading tasks...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">
          {project?.name} Tasks
        </h1>
        <button
          onClick={() => router.push(`/projects/${params.projectId}`)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Back to Project
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">All Tasks ({tasks.length})</h2>
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create New Task
          </button>
        </div>

        {/* Create Task Form */}
        {showCreateForm && (
          <div className="p-4 border border-gray-200 rounded-lg mb-6">
            <h3 className="text-lg font-medium mb-4">Create New Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title*</label>
                <input
                  type="text"
                  value={newTaskData.title}
                  onChange={(e) => setNewTaskData({ ...newTaskData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={newTaskData.description}
                  onChange={(e) => setNewTaskData({ ...newTaskData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Priority</label>
                <select
                  value={newTaskData.priority}
                  onChange={(e) => setNewTaskData({ ...newTaskData, priority: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value={TaskPriority.LOW}>Low</option>
                  <option value={TaskPriority.MEDIUM}>Medium</option>
                  <option value={TaskPriority.HIGH}>High</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Edit Task Form */}
        {editingTaskId && (
          <div className="p-4 border border-gray-200 rounded-lg mb-6 bg-yellow-50">
            <h3 className="text-lg font-medium mb-4">Edit Task</h3>
            <form onSubmit={handleUpdateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title*</label>
                <input
                  type="text"
                  value={editTaskData.title}
                  onChange={(e) => setEditTaskData({ ...editTaskData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={editTaskData.description || ''}
                  onChange={(e) => setEditTaskData({ ...editTaskData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select
                    value={editTaskData.status}
                    onChange={(e) => setEditTaskData({ ...editTaskData, status: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                  >
                    <option value={TaskStatus.TODO}>To Do</option>
                    <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                    <option value={TaskStatus.DONE}>Done</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    value={editTaskData.priority}
                    onChange={(e) => setEditTaskData({ ...editTaskData, priority: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                  >
                    <option value={TaskPriority.LOW}>Low</option>
                    <option value={TaskPriority.MEDIUM}>Medium</option>
                    <option value={TaskPriority.HIGH}>High</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingTaskId(null)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Update Task
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks List */}
        {tasks.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No tasks found. Create your first task.
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{task.title}</h3>
                    {task.description && (
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingTaskId(task.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-xs text-gray-500">Status</span>
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                        className="ml-1 px-2 py-1 text-xs border rounded"
                      >
                        <option value={TaskStatus.TODO}>To Do</option>
                        <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                        <option value={TaskStatus.DONE}>Done</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-xs text-gray-500">Priority</span>
                      <span className={`ml-1 px-2 py-1 text-xs rounded ${task.priority === TaskPriority.HIGH ? 'bg-red-100 text-red-800' :
                          task.priority === TaskPriority.MEDIUM ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                        }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}