
'use client';

import { useState, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'AUTHOR';
  canPublishDirectly?: boolean;
};

export default function UserPermissions() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // In a real app, you'd fetch this from an API
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleToggle = (id: string) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, canPublishDirectly: !user.canPublishDirectly } : user
      )
    );
  };

  const handleSave = () => {
    // In a real app, you'd send this to an API
    console.log('Saving user permissions:', users);
    alert('User permissions saved! (Check console)');
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Permissions</h2>
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-bold">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
            {user.role === 'AUTHOR' && (
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={user.canPublishDirectly || false}
                  onChange={() => handleToggle(user.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-purple-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                <span className="ml-3 text-sm font-medium text-gray-900">Allow Direct Publish</span>
              </label>
            )}
          </div>
        ))}
      </div>
      <div className="pt-6">
        <button onClick={handleSave} className="px-6 py-2 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">
          Save Permissions
        </button>
      </div>
    </div>
  );
}
