// import { notFound } from 'next/navigation';
// import { useGetProjectQuery, useUpdateProjectMutation, useDeleteProjectMutation } from '@/lib/services/projectApi';
// import { TaskStatusBadge, TaskPriorityBadge } from '@/components/TaskBadges';
// import { Button } from '@/components/ui/button';
// import { TaskList } from '../../../Components/projects';
// import { ProjectForm } from '@/components/ProjectForm';
// import { useState } from 'react';
// import { useRouter } from 'next/router';

// export default function ProjectDetailPage({
//   params,
// }: {
//   params: { projectId: string };
// }) {
//   // Fetch project data
//   const { data: project, isLoading, error } = useGetProjectQuery(params.projectId);
//   const [updateProject] = useUpdateProjectMutation();
//   const [deleteProject] = useDeleteProjectMutation();
//   const router = useRouter();

//   const [isEditing, setIsEditing] = useState(false);
//   const [projectData, setProjectData] = useState({
//     name: '',
//     description: '',
//   });

//   // Initialize form data
//   useEffect(() => {
//     if (project) {
//       setProjectData({
//         name: project.name,
//         description: project.description || '',
//       });
//     }
//   }, [project]);

//   if (isLoading) return <div className="p-4">Loading project...</div>;
//   if (error || !project) notFound();

//   const handleUpdate = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await updateProject({
//         projectId: params.projectId,
//         changes: projectData
//       }).unwrap();
//       setIsEditing(false);
//     } catch (err) {
//       console.error('Failed to update project:', err);
//     }
//   };

//   const handleDelete = async () => {
//     if (confirm('Are you sure you want to delete this project?')) {
//       try {
//         await deleteProject(params.projectId).unwrap();
//         router.push('/projects');
//       } catch (err) {
//         console.error('Failed to delete project:', err);
//       }
//     }
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-2xl font-bold">
//           {isEditing ? (
//             <input
//               type="text"
//               value={projectData.name}
//               onChange={(e) => setProjectData({...projectData, name: e.target.value})}
//               className="border rounded px-2 py-1"
//             />
//           ) : (
//             project.name
//           )}
//         </h1>
//         <div className="flex gap-2">
//           {isEditing ? (
//             <>
//               <Button onClick={handleUpdate}>Save</Button>
//               <Button variant="outline" onClick={() => setIsEditing(false)}>
//                 Cancel
//               </Button>
//             </>
//           ) : (
//             <>
//               <Button onClick={() => setIsEditing(true)}>Edit Project</Button>
//               <Button variant="destructive" onClick={handleDelete}>
//                 Delete Project
//               </Button>
//             </>
//           )}
//         </div>
//       </div>

//       {isEditing ? (
//         <div className="mb-8">
//           <label className="block text-sm font-medium mb-1">Description</label>
//           <textarea
//             value={projectData.description}
//             onChange={(e) => setProjectData({...projectData, description: e.target.value})}
//             className="w-full border rounded p-2 min-h-[100px]"
//           />
//         </div>
//       ) : (
//         project.description && (
//           <div className="mb-8">
//             <h2 className="text-lg font-semibold mb-2">Description</h2>
//             <p className="text-gray-700">{project.description}</p>
//           </div>
//         )
//       )}

//       <div className="mb-8">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-semibold">Tasks</h2>
//           <Button>Create New Task</Button>
//         </div>
//         <TaskList projectId={params.projectId} />
//       </div>

//       <div className="border-t pt-4">
//         <h2 className="text-lg font-semibold mb-2">Project Details</h2>
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Created At</h3>
//             <p>{new Date(project.createdAt).toLocaleDateString()}</p>
//           </div>
//           <div>
//             <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
//             <p>{new Date(project.updatedAt).toLocaleDateString()}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }