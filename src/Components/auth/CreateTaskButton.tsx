// src/components/CreateTaskButton.tsx
'use client';
import { useAppSelector } from '@/lib/hooks';

export default function CreateTaskButton() {
  const { role } = useAppSelector((state) => state.auth);
  
  if (role !== 'admin' && role !== 'manager') return null;

  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded">
      Create Task
    </button>
  );
}