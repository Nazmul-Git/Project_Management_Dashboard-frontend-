'use client'
import { useState } from 'react';
import { useAppSelector } from '../../lib/hooks/hooks';
import {
  useGetProjectsQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
  useGetProjectMembersQuery,
  useAddProjectMemberMutation,
  useRemoveProjectMemberMutation
} from '../../lib/services/projectApi';
import { useGetUsersQuery } from '../../lib/services/authApi';
import type { Project, ProjectStatus, ProjectType } from '../../types/project';
import type { User } from '../../types/user';

// Type guard to check if member is a User object
function isUser(member: string | User): member is User {
  return typeof member === 'object' && 'id' in member && 'username' in member;
}

export default function ProjectPage() {
  const { user } = useAppSelector(state => state.auth);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState('');

  // API Calls
  const { data: projects = [], isLoading, refetch } = useGetProjectsQuery();
  const { data: users = [] } = useGetUsersQuery();
  const { data: members = [] } = useGetProjectMembersQuery(selectedProject?.id || '', {
    skip: !selectedProject
  });

  const [createProject] = useCreateProjectMutation();
  const [updateProject] = useUpdateProjectMutation();
  const [deleteProject] = useDeleteProjectMutation();
  const [addMember] = useAddProjectMemberMutation();
  const [removeMember] = useRemoveProjectMemberMutation();

  // Project Form Handlers
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const projectData = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      type: formData.get('type') as ProjectType,
      status: formData.get('status') as ProjectStatus
    };

    try {
      if (selectedProject) {
        await updateProject({
          id: selectedProject.id,
          changes: projectData
        }).unwrap();
      } else {
        await createProject(projectData).unwrap();
      }
      setShowProjectForm(false);
      form.reset();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      await deleteProject(projectId).unwrap();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  // Member Form Handlers
  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    try {
      await addMember({
        projectId: selectedProject.id,
        userId: selectedMember
      }).unwrap();
      setShowMemberForm(false);
      setSelectedMember('');
    } catch (error) {
      console.error('Error adding member:', error);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!selectedProject) return;

    try {
      await removeMember({
        projectId: selectedProject.id,
        memberId
      }).unwrap();
    } catch (error) {
      console.error('Error removing member:', error);
    }
  };

  // Status and Type Helpers
  const getStatusClass = (status: ProjectStatus) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'archived': return 'bg-yellow-100 text-yellow-800';
      case 'deleted': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeClass = (type: ProjectType) => {
    switch (type) {
      case 'frontend': return 'bg-blue-100 text-blue-800';
      case 'backend': return 'bg-purple-100 text-purple-800';
      case 'ui/ux': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Helper function to get member display info
  const getMemberInfo = (member: string | User) => {
    if (isUser(member)) {
      return {
        id: member.id,
        displayName: member.username,
        initials: member.username.charAt(0).toUpperCase()
      };
    }
    return {
      id: member,
      displayName: member,
      initials: member.charAt(0).toUpperCase()
    };
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Project Management</h1>
        <button
          onClick={() => {
            setSelectedProject(null);
            setShowProjectForm(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create Project
        </button>
      </div>

      {/* Project List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <div key={project.id} className="border rounded-lg p-6 shadow hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-semibold">{project.name}</h2>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusClass(project.status)}`}>
                {project.status}
              </span>
            </div>

            <p className="text-gray-600 mb-4">{project.description}</p>

            <div className="flex items-center mb-4">
              <span className={`text-xs px-2 py-1 rounded-full ${getTypeClass(project.type)}`}>
                {project.type}
              </span>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Members</h3>
              <div className="flex flex-wrap gap-2">
                {project.members.map(member => {
                  const { id, displayName, initials } = getMemberInfo(member);
                  return (
                    <div key={id} className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                        {initials}
                      </div>
                      <span>{displayName}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setSelectedProject(project);
                  setShowProjectForm(true);
                }}
                className="text-blue-600 hover:text-blue-800"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  setSelectedProject(project);
                  setShowMemberForm(true);
                }}
                className="text-green-600 hover:text-green-800"
              >
                Members
              </button>
              <button
                onClick={() => handleDeleteProject(project.id)}
                className="text-red-600 hover:text-red-800"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Project Form Modal */}
      {showProjectForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              {selectedProject ? 'Edit Project' : 'Create Project'}
            </h2>

            <form onSubmit={handleProjectSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={selectedProject?.name || ''}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  defaultValue={selectedProject?.description || ''}
                  className="w-full px-3 py-2 border rounded"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 mb-2">Type</label>
                  <select
                    name="type"
                    defaultValue={selectedProject?.type || 'frontend'}
                    className="w-full px-3 py-2 border rounded"
                  >
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="ui/ux">UI/UX</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Status</label>
                  <select
                    name="status"
                    defaultValue={selectedProject?.status || 'active'}
                    className="w-full px-3 py-2 border rounded"
                  >
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowProjectForm(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {selectedProject ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Member Management Modal */}
      {showMemberForm && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              Manage Members for {selectedProject.name}
            </h2>

            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Current Members</h3>
              <div className="space-y-2">
                {members.map(member => {
                  const { id, displayName, initials } = getMemberInfo(member);
                  return (
                    <div key={id} className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-2">
                          {initials}
                        </div>
                        <span>{displayName}</span>
                      </div>
                      <button
                        onClick={() => handleRemoveMember(id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleAddMember}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Add New Member</label>
                <select
                  value={selectedMember}
                  onChange={(e) => setSelectedMember(e.target.value)}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="">Select a user</option>
                  {users
                    .filter(user => !members.some(m => 
                      isUser(m) ? m.id === user.id : m === user.id
                    ))
                    .map(user => (
                      <option key={user.id} value={user.id}>
                        {user.username} ({user.email})
                      </option>
                    ))}
                </select>
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowMemberForm(false)}
                  className="px-4 py-2 border rounded"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={!selectedMember}
                  className={`px-4 py-2 rounded ${selectedMember ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}