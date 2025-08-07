'use client';

import { useAuth } from '@/context/AuthContext';
import UserPermissions from '@/components/UserPermissions';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [allowDirectPublish, setAllowDirectPublish] = useState(false);

  useEffect(() => {
    if (user && user.role !== 'ADMIN') {
      router.push('/admin/dashboard');
    }
  }, [user, router]);

  if (!user || user.role !== 'ADMIN') {
    return <p>Access Denied</p>;
  }

  const handleSave = () => {
    console.log('Settings saved:', { allowDirectPublish });
    alert('Settings saved! (Check console)');
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Site Settings</h1>
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <h2 className="font-bold">Allow Authors to Publish Directly</h2>
            <p className="text-sm text-gray-500">If enabled, authors can publish articles without admin review.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={allowDirectPublish}
              onChange={() => setAllowDirectPublish(!allowDirectPublish)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-purple-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>
        <div className="pt-4">
          <button onClick={handleSave} className="px-6 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
            Save Settings
          </button>
        </div>
      </div>
      <UserPermissions />
    </div>
  );
}
