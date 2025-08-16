'use client';
import { useForm } from 'react-hook-form';
import { ProjectFormValues } from '@/types/project';

interface ProjectFormProps {
  defaultValues?: Partial<ProjectFormValues>;
  onSubmit: (values: ProjectFormValues) => void;
  isLoading?: boolean;
}

const ProjectForm = ({ defaultValues, onSubmit, isLoading }: ProjectFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormValues>({
    defaultValues: {
      name: '',
      description: '',
      type: 'web',
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name">Project Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter project name"
          {...register('name')}
          className="w-full p-2 border rounded"
        />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <input
          id="description"
          type="text"
          placeholder="Enter project description"
          {...register('description')}
          className="w-full p-2 border rounded"
        />
        {errors.description && <span className="text-red-500 text-sm">{errors.description.message}</span>}
      </div>

      <div>
        <label htmlFor="type">Project Type</label>
        <select
          id="type"
          {...register('type')}
          className="w-full p-2 border rounded"
        >
          <option value="web">Web</option>
          <option value="mobile">Mobile</option>
          <option value="design">Design</option>
          <option value="marketing">Marketing</option>
          <option value="other">Other</option>
        </select>
        {errors.type && <span className="text-red-500 text-sm">{errors.type.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {isLoading ? 'Saving...' : 'Save Project'}
      </button>
    </form>
  );
};

export default ProjectForm;