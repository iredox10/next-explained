'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import SunEditor from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css';
import { ArrowLeft, Settings } from 'lucide-react';

export default function ArticleEditor({ article: initialArticle, isNew }: { article?: any, isNew: boolean }) {
  const { user } = useAuth();
  const router = useRouter();
  const [content, setContent] = useState(initialArticle?.content || '');
  const [article, setArticle] = useState(initialArticle || {
    title: '',
    excerpt: '',
    image: '',
    status: 'DRAFT',
    authorId: user?.id,
  });
  const [isSettingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setArticle((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setArticle((prev: any) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (status: string) => {
    const finalArticle = { ...article, content, status };
    console.log(`Saving as ${status}:`, finalArticle);
    alert(`Article saved as ${status}! (Check console)`);
    router.push('/admin/articles');
  };

  if (!user) return null;

  const ActionButtons = () => (
    <div className="flex items-center space-x-3">
      {user.role === 'AUTHOR' ? (
        <>
          <button onClick={() => handleSave('DRAFT')} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Save Draft</button>
          <button onClick={() => handleSave('PENDING_REVIEW')} className="px-4 py-2 text-sm font-semibold text-white bg-yellow-500 rounded-md hover:bg-yellow-600">Submit for Review</button>
        </>
      ) : (
        <>
          <button onClick={() => handleSave('DRAFT')} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Save Draft</button>
          <button onClick={() => handleSave('PUBLISHED')} className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-md hover:bg-purple-700">Publish</button>
        </>
      )}
    </div>
  );

  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col">
      <header className="flex items-center justify-between p-3 border-b bg-white flex-shrink-0 z-10">
        <div className="flex items-center space-x-4">
          <button onClick={() => router.push('/admin/articles')} className="p-2 rounded-md hover:bg-gray-200">
            <ArrowLeft size={20} />
          </button>
          <div>
            <input
              name="title"
              value={article.title}
              onChange={handleChange}
              placeholder="Article Title"
              className="text-xl font-bold border-none focus:ring-0 p-1"
            />
            <p className="text-xs text-gray-500">/articles/{article.slug || 'new-article'}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <ActionButtons />
          <button onClick={() => setSettingsOpen(!isSettingsOpen)} className="p-2 rounded-md hover:bg-gray-200">
            <Settings size={20} />
          </button>
        </div>
      </header>

      {isSettingsOpen && (
        <div className="bg-white border-b p-4 space-y-4">
          <h3 className="font-bold">Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold">Status</label>
              <select name="status" value={article.status} onChange={handleChange} className="w-full p-2 mt-1 border-gray-300 rounded-md" disabled={user.role === 'AUTHOR'}>
                <option value="DRAFT">Draft</option>
                <option value="PENDING_REVIEW">Pending Review</option>
                {user.role === 'ADMIN' && <option value="PUBLISHED">Published</option>}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold">Featured Image</label>
              <div className="mt-1 flex items-center space-x-4">
                <div className="w-24 h-16 bg-gray-200 rounded-md overflow-hidden flex-shrink-0">
                  {article.image && <img src={article.image} alt="Preview" className="w-full h-full object-cover" />}
                </div>
                <input
                  type="file"
                  id="image-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                <label htmlFor="image-upload" className="cursor-pointer px-3 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  Change
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow relative">
        <SunEditor
          setContents={content}
          onChange={setContent}
          width="100%"
          height="100%"
          setOptions={{
            buttonList: [
              ['undo', 'redo'], ['font', 'fontSize', 'formatBlock'], ['bold', 'underline', 'italic', 'strike'],
              ['removeFormat'], '/',
              ['fontColor', 'hiliteColor'], ['outdent', 'indent'], ['align', 'horizontalRule', 'list', 'table'],
              ['link', 'image', 'video'], ['fullScreen', 'showBlocks', 'codeView'], ['preview', 'print'],
            ],
          }}
        />
      </main>
    </div>
  );
}
