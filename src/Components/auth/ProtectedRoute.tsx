'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/hooks/hooks';
import { useGetCurrentUserQuery } from '@/lib/services/authApi';

export default function ProtectedRoute({ 
  children,
  roles = [],
}: {
  children: React.ReactNode;
  roles?: string[];
}) {
  const router = useRouter();
  const { user, token } = useAppSelector((state: { auth: any; }) => state.auth);
  const { isLoading } = useGetCurrentUserQuery(undefined, { skip: !token });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    } else if (user && roles.length > 0 && !roles.includes(user.role)) {
      router.push('/unauthorized');
    }
  }, [user, isLoading, roles, router]);

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}