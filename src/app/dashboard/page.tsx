// 'use client';
// import dynamic from 'next/dynamic';
// import { Suspense } from 'react';
// import { useGetTasksQuery, useGetProjectsQuery } from '@/lib/services/taskApi';
// import { useGetCurrentUserQuery } from '@/lib/services/authApi';
// import { User } from '@/types/user';
// import { Plus, Calendar, Users, CheckCircle, Clock } from 'lucide-react';

// // Lazy load heavy components
// const TaskBoard = dynamic(() => import('@/Components/tasks/TaskList'), {
//   loading: () => <div className="bg-gray-100 rounded-lg p-4 h-96 animate-pulse" />,
//   ssr: false
// });

// const GanttChart = dynamic(() => import('@/components/'), {
//   loading: () => <div className="bg-gray-100 rounded-lg p-4 h-96 animate-pulse" />,
//   ssr: false
// });

// const TaskForm = dynamic(() => import('@/Components/tasks/TaskForm'), { ssr: false });

// interface UserStats {
//   completedTasks: number;
//   pendingTasks: number;
//   projectsInvolved: number;
// }

// const UserStatsCard = ({ user, stats }: { user: User; stats: UserStats }) => (
//   <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
//     <div className="pb-2">
//       <p className="text-sm text-gray-500">Your Performance</p>
//       <h3 className="text-4xl font-bold">{stats.completedTasks}</h3>
//     </div>
//     <div className="text-xs text-gray-400">
//       +{stats.pendingTasks} pending in {stats.projectsInvolved} projects
//     </div>
//   </div>
// );

// export default function Dashboard() {
//   const { data: tasks, isLoading: tasksLoading } = useGetTasksQuery();
//   const { data: projects, isLoading: projectsLoading } = useGetProjectsQuery();
//   const { data: currentUser } = useGetCurrentUserQuery();
  
//   const isLoading = tasksLoading || projectsLoading;

//   // Calculate user stats
//   const userStats = {
//     completedTasks: tasks?.filter(t => 
//       t.status === 'done' && t.assignedTo?.id === currentUser?.id
//     ).length || 0,
//     pendingTasks: tasks?.filter(t => 
//       t.status !== 'done' && t.assignedTo?.id === currentUser?.id
//     ).length || 0,
//     projectsInvolved: projects?.filter(p => 
//       p.members.some(m => m.id === currentUser?.id)
//     ).length || 0
//   };

//   if (isLoading) {
//     return <div className="p-6">Loading...</div>;
//   }

//   return (
//     <div className="space-y-6 p-6">
//       {/* Header Section */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold">Dashboard</h1>
//           <p className="text-gray-500">
//             Welcome back, {currentUser?.username}
//           </p>
//         </div>
//         <div className="flex gap-4">
//           <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
//             <Plus className="mr-2 h-4 w-4" />
//             New Task
//           </button>
//         </div>
//       </div>

//       {/* Stats Overview */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <div className="rounded-lg border bg-white shadow-sm p-6">
//           <div className="flex flex-row items-center justify-between pb-2">
//             <h3 className="text-sm font-medium">Total Projects</h3>
//             <Users className="h-4 w-4 text-gray-400" />
//           </div>
//           <div className="text-2xl font-bold">{projects?.length || 0}</div>
//         </div>
        
//         <div className="rounded-lg border bg-white shadow-sm p-6">
//           <div className="flex flex-row items-center justify-between pb-2">
//             <h3 className="text-sm font-medium">Active Tasks</h3>
//             <Clock className="h-4 w-4 text-gray-400" />
//           </div>
//           <div className="text-2xl font-bold">
//             {tasks?.filter(t => t.status !== 'done').length || 0}
//           </div>
//         </div>
        
//         <div className="rounded-lg border bg-white shadow-sm p-6">
//           <div className="flex flex-row items-center justify-between pb-2">
//             <h3 className="text-sm font-medium">Completed</h3>
//             <CheckCircle className="h-4 w-4 text-gray-400" />
//           </div>
//           <div className="text-2xl font-bold">
//             {tasks?.filter(t => t.status === 'done').length || 0}
//           </div>
//         </div>

//         {currentUser && <UserStatsCard user={currentUser} stats={userStats} />}
//       </div>

//       {/* Main Content */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2 space-y-6">
//           {/* Task Board */}
//           <div className="rounded-lg border bg-white shadow-sm">
//             <div className="p-6">
//               <h2 className="text-lg font-semibold">Task Board</h2>
//             </div>
//             <div className="p-6 pt-0">
//               <Suspense fallback={<div className="bg-gray-100 rounded-lg p-4 h-96 animate-pulse" />}>
//                 <TaskBoard tasks={tasks || []} />
//               </Suspense>
//             </div>
//           </div>
//         </div>

//         <div className="space-y-6">
//           {/* Gantt Chart */}
//           <div className="rounded-lg border bg-white shadow-sm">
//             <div className="p-6">
//               <h2 className="text-lg font-semibold">Project Timeline</h2>
//             </div>
//             <div className="p-6 pt-0">
//               <Suspense fallback={<div className="bg-gray-100 rounded-lg p-4 h-96 animate-pulse" />}>
//                 <GanttChart tasks={tasks || []} />
//               </Suspense>
//             </div>
//           </div>

//           {/* User Profile Summary */}
//           {currentUser && (
//             <div className="rounded-lg border bg-white shadow-sm">
//               <div className="p-6">
//                 <h2 className="text-lg font-semibold">Your Profile</h2>
//               </div>
//               <div className="p-6 pt-0 space-y-4">
//                 <div className="flex items-center space-x-4">
//                   <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
//                     {currentUser.avatar ? (
//                       <img 
//                         src={currentUser.avatar} 
//                         alt={currentUser.username}
//                         className="rounded-full h-full w-full object-cover"
//                       />
//                     ) : (
//                       <span className="text-lg font-medium">
//                         {currentUser.username.charAt(0).toUpperCase()}
//                       </span>
//                     )}
//                   </div>
//                   <div>
//                     <h3 className="font-medium">{currentUser.username}</h3>
//                     <p className="text-sm text-gray-500">{currentUser.email}</p>
//                   </div>
//                 </div>
                
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm text-gray-500">Role</span>
//                     <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 capitalize">
//                       {currentUser.role}
//                     </span>
//                   </div>
                  
//                   {currentUser.professionRoleType && (
//                     <div className="flex items-center justify-between">
//                       <span className="text-sm text-gray-500">Specialization</span>
//                       <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
//                         {currentUser.professionRoleType.replace('/', ' / ')}
//                       </span>
//                     </div>
//                   )}
                  
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm text-gray-500">Member Since</span>
//                     <span className="text-sm">
//                       {new Date(currentUser.createdAt).toLocaleDateString()}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }