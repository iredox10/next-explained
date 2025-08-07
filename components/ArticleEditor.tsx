'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import SunEditor from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css'; // Import SunEditor CSS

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

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setArticle((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSaveDraft = () => {
    const finalArticle = { ...article, content };
    console.log('Saving draft:', { ...finalArticle, status: 'DRAFT' });
    alert('Article saved as draft! (Check console)');
    router.push('/admin/articles');
  };

  const handleSubmitForReview = () => {
    const finalArticle = { ...article, content };
    console.log('Submitting for review:', { ...finalArticle, status: 'PENDING_REVIEW' });
    alert('Article submitted for review! (Check console)');
    router.push('/admin/articles');
  };

  const handlePublish = () => {
    const finalArticle = { ...article, content };
    console.log('Publishing article:', { ...finalArticle, status: 'PUBLISHED' });
    alert('Article published! (Check console)');
    router.push('/admin/articles');
  };

  if (!user) return null;

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        {isNew ? 'Create New Article' : 'Edit Article'}
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <input
            name="title"
            value={article.title}
            onChange={handleChange}
            placeholder="Article Title"
            className="w-full p-3 text-2xl font-bold border-2 border-gray-200 rounded-md focus:ring-purple-500 focus:border-purple-500"
          />
          <textarea
            name="excerpt"
            value={article.excerpt}
            onChange={handleChange}
            placeholder="Excerpt..."
            rows={3}
            className="w-full p-3 border-2 border-gray-200 rounded-md focus:ring-purple-500 focus:border-purple-500"
          />
          <SunEditor
            setContents={content}
            onChange={setContent}
            setOptions={{
              height: '600',
              buttonList: [
                ['undo', 'redo'],
                ['font', 'fontSize', 'formatBlock'],
                ['bold', 'underline', 'italic', 'strike', 'subscript', 'superscript'],
                ['removeFormat'],
                '/', // Line break
                ['fontColor', 'hiliteColor'],
                ['outdent', 'indent'],
                ['align', 'horizontalRule', 'list', 'table'],
                ['link', 'image', 'video'],
                ['fullScreen', 'showBlocks', 'codeView'],
                ['preview', 'print'],
              ],
            }}
          />
        </div>
        <div className="lg:col-span-1 space-y-6 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold">Settings</h3>
          <div>
            <label className="font-semibold">Status</label>
            <select
              name="status"
              value={article.status}
              onChange={handleChange}
              className="w-full p-2 mt-1 border-2 border-gray-200 rounded-md"
              disabled={user.role === 'AUTHOR'}
            >
              <option value="DRAFT">Draft</option>
              <option value="PENDING_REVIEW">Pending Review</option>
              {user.role === 'ADMIN' && <option value="PUBLISHED">Published</option>}
            </select>
            {user.role === 'AUTHOR' && <p className="text-xs text-gray-500 mt-1">Admin will review and publish.</p>}
          </div>
          <div>
            <label className="font-semibold">Image URL</label>
            <input
              name="image"
              value={article.image}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full p-2 mt-1 border-2 border-gray-200 rounded-md"
            />
          </div>
          <div className="space-y-3 pt-4 border-t">
            {user.role === 'AUTHOR' ? (
              <>
                <button onClick={handleSaveDraft} className="w-full py-2 px-4 font-bold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Save Draft</button>
                <button onClick={handleSubmitForReview} className="w-full py-2 px-4 font-bold text-white bg-yellow-500 rounded-md hover:bg-yellow-600">Submit for Review</button>
              </>
            ) : (
              <>
                <button onClick={handleSaveDraft} className="w-full py-2 px-4 font-bold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Save Draft</button>
                <button onClick={handlePublish} className="w-full py-2 px-4 font-bold text-white bg-purple-600 rounded-md hover:bg-purple-700">Publish Article</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
