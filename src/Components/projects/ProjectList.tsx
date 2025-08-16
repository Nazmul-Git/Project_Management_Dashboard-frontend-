'use client';
import { useGetProjectsQuery } from '@/lib/services/projectApi';
import { ProjectStatus, ProjectType } from '@/types/project';
import Link from 'next/link';

const ProjectList = () => {
  const { data: projects, isLoading, error } = useGetProjectsQuery();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="border rounded-lg overflow-hidden">
            <div className="p-4 border-b">
              <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="p-4">
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse mb-2"></div>
              <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4">Error loading projects</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects?.map((project) => (
        <Link key={project.id} href={`/projects/${project.id}`} className="hover:shadow-lg transition-shadow">
          <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4 border-b">
              <div className="flex justify-between items-start">
                <h3 className="font-medium">{project.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  project.status === ProjectStatus.ACTIVE 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                {project.description || 'No description'}
              </p>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 text-xs border rounded">
                  {project.type}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProjectList;