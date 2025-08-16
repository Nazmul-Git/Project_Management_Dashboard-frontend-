'use client';
import { useGetProjectMembersQuery, useRemoveProjectMemberMutation } from '@/lib/services/projectApi';
import { User } from '@/types/user';

interface ProjectMembersProps {
  projectId: string;
  currentUserId: string;
}

const ProjectMembers = ({ projectId, currentUserId }: ProjectMembersProps) => {
  const { data: members, isLoading } = useGetProjectMembersQuery(projectId);
  const [removeMember] = useRemoveProjectMemberMutation();

  const handleRemoveMember = async (memberId: string) => {
    try {
      await removeMember({ projectId, memberId }).unwrap();
      alert('Member removed from project');
    } catch (err) {
      alert('Failed to remove member');
    }
  };

  if (isLoading) return <div>Loading members...</div>;

  return (
    <div className="border rounded-lg p-4">
      <table className="w-full border-collapse">
        <caption className="text-lg font-medium mb-4">Project Team Members</caption>
        <thead>
          <tr className="border-b">
            <th className="text-left p-3">Member</th>
            <th className="text-left p-3">Role</th>
            <th className="text-left p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members?.map((member) => (
            <tr key={member._id} className="border-b hover:bg-gray-50">
              <td className="p-3">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {member.avatar ? (
                      <img src={member.avatar} alt={member.username} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-sm font-medium">
                        {member.username.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{member.username}</p>
                    <p className="text-sm text-gray-500">{member.email}</p>
                  </div>
                </div>
              </td>
              <td className="p-3">
                <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                  {member.role}
                </span>
              </td>
              <td className="p-3">
                {member._id !== currentUserId && (
                  <button
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                    onClick={() => handleRemoveMember(member._id)}
                  >
                    Remove
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectMembers;