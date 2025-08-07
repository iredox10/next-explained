'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, ReactNode } from 'react';
import Link from 'next/link';
import { Home, FileText, Users, Settings } from 'lucide-react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user === null) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-purple-800 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold">Admin Panel</div>
        <nav className="flex-grow">
          <ul>
            <li>
              <Link href="/admin/dashboard" className="flex items-center p-4 hover:bg-purple-700">
                <Home className="mr-3" /> Dashboard
              </Link>
            </li>
            <li>
              <Link href="/admin/articles" className="flex items-center p-4 hover:bg-purple-700">
                <FileText className="mr-3" /> Articles
              </Link>
            </li>
            <li>
              <Link href="/admin/series" className="flex items-center p-4 hover:bg-purple-700">
                <FileText className="mr-3" /> Series
              </Link>
            </li>
            <li>
              <Link href="/admin/explained" className="flex items-center p-4 hover:bg-purple-700">
                <FileText className="mr-3" /> Explained
              </Link>
            </li>
            {user.role === 'ADMIN' && (
              <>
                <li>
                  <Link href="/admin/featured" className="flex items-center p-4 hover:bg-purple-700">
                    <Users className="mr-3" /> Featured
                  </Link>
                </li>
                <li>
                  <Link href="/admin/settings" className="flex items-center p-4 hover:bg-purple-700">
                    <Settings className="mr-3" /> Settings
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
        <div className="p-4 border-t border-purple-700">
          <p>{user.name}</p>
          <button onClick={() => {
            logout();
            router.push('/login');
          }} className="w-full mt-2 text-left text-purple-200 hover:text-white">
            Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
