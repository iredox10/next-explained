'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import SunEditor from 'suneditor-react';
import 'suneditor/dist/css/suneditor.min.css';
import { ArrowLeft, PlusCircle, Edit, Trash2 } from 'lucide-react';

interface ContentEditorProps {
  contentType: 'series' | 'explained';
  initialData?: any;
  isNew: boolean;
}

export default function ContentEditor({ contentType, initialData, isNew }: ContentEditorProps) {
  const { user } = useAuth();
  const router = useRouter();

  const [data, setData] = useState(initialData || {
    title: '',
    slug: '',
    image: '',
    ...(contentType === 'explained' && { excerpt: '', content: '', takeaways: [] }),
    ...(contentType === 'series' && { articles: [] }),
  });
  const [content, setContent] = useState(initialData?.content || '');

  useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  useEffect(() => {
    if (contentType === 'explained') {
      setData((prev: any) => ({ ...prev, content }));
    }
  }, [content, contentType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setData((prev: any) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    console.log(`Saving ${contentType}:`, data);
    alert(`${contentType} saved! (Check console)`);
    router.push(`/admin/${contentType}s`);
  };

  // For Series: Article Management
  const handleAddArticle = () => {
    const newArticle = { id: Date.now(), title: '', slug: '', author: '', date: '', excerpt: '', content: '', image: '' };
    setData((prev: any) => ({
      ...prev,
      articles: [...prev.articles, newArticle],
    }));
  };

  const handleArticleChange = (index: number, field: string, value: string) => {
    const updatedArticles = data.articles.map((article: any, i: number) =>
      i === index ? { ...article, [field]: value } : article
    );
    setData((prev: any) => ({ ...prev, articles: updatedArticles }));
  };

  const handleRemoveArticle = (index: number) => {
    const updatedArticles = data.articles.filter((_: any, i: number) => i !== index);
    setData((prev: any) => ({ ...prev, articles: updatedArticles }));
  };

  // For Explained: Takeaway Management
  const handleAddTakeaway = () => {
    setData((prev: any) => ({
      ...prev,
      takeaways: [...prev.takeaways, ''],
    }));
  };

  const handleTakeawayChange = (index: number, value: string) => {
    const updatedTakeaways = data.takeaways.map((takeaway: string, i: number) =>
      i === index ? value : takeaway
    );
    setData((prev: any) => ({ ...prev, takeaways: updatedTakeaways }));
  };

  const handleRemoveTakeaway = (index: number) => {
    const updatedTakeaways = data.takeaways.filter((_: string, i: number) => i !== index);
    setData((prev: any) => ({ ...prev, takeaways: updatedTakeaways }));
  };

  if (!user) return null;

  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col">
      <header className="flex items-center justify-between p-3 border-b bg-white flex-shrink-0 z-10">
        <div className="flex items-center space-x-4">
          <button onClick={() => router.push(`/admin/${contentType}s`)} className="p-2 rounded-md hover:bg-gray-200">
            <ArrowLeft size={20} />
          </button>
          <div>
            <input
              name="title"
              value={data.title}
              onChange={handleChange}
              placeholder={`${contentType === 'series' ? 'Series' : 'Explained Article'} Title`}
              className="text-xl font-bold border-none focus:ring-0 p-1"
            />
            <p className="text-xs text-gray-500">/{contentType}s/{data.slug || 'new-' + contentType}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={handleSave} className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-md hover:bg-purple-700">Save</button>
        </div>
      </header>

      <main className="flex-grow relative p-4 overflow-y-auto">
        <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
          {/* Common Fields */}
          <div>
            <label htmlFor="slug" className="block text-sm font-semibold text-gray-700 mb-1">Slug</label>
            <input
              type="text"
              id="slug"
              name="slug"
              value={data.slug}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="e.g., my-new-series-or-explained-article"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Featured Image URL</label>
            <div className="mt-1 flex items-center space-x-4">
              <div className="w-32 h-20 bg-gray-200 rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center text-gray-500 text-xs">
                {data.image ? <img src={data.image} alt="Preview" className="w-full h-full object-cover" /> : 'No Image'}
              </div>
              <input
                type="text"
                name="image"
                value={data.image}
                onChange={handleChange}
                className="flex-grow p-2 border border-gray-300 rounded-md"
                placeholder="Enter image URL or upload"
              />
              {/* File upload functionality can be added here if needed */}
            </div>
          </div>

          {/* Explained Specific Fields */}
          {contentType === 'explained' && (
            <>
              <div>
                <label htmlFor="excerpt" className="block text-sm font-semibold text-gray-700 mb-1">Excerpt</label>
                <textarea
                  id="excerpt"
                  name="excerpt"
                  value={data.excerpt}
                  onChange={handleChange}
                  rows={3}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="A short summary of the explained article"
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Content</label>
                <SunEditor
                  setContents={content}
                  onChange={setContent}
                  width="100%"
                  height="400px"
                  setOptions={{
                    buttonList: [
                      ['undo', 'redo'], ['font', 'fontSize', 'formatBlock'], ['bold', 'underline', 'italic', 'strike'],
                      ['removeFormat'], '/',
                      ['fontColor', 'hiliteColor'], ['outdent', 'indent'], ['align', 'horizontalRule', 'list', 'table'],
                      ['link', 'image', 'video'], ['fullScreen', 'showBlocks', 'codeView'], ['preview', 'print'],
                    ],
                  }}
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">Key Takeaways</h3>
                {data.takeaways.map((takeaway: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2 mb-2">
                    <input
                      type="text"
                      value={takeaway}
                      onChange={(e) => handleTakeawayChange(index, e.target.value)}
                      className="flex-grow p-2 border border-gray-300 rounded-md"
                      placeholder={`Takeaway ${index + 1}`}
                    />
                    <button onClick={() => handleRemoveTakeaway(index)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
                <button onClick={handleAddTakeaway} className="mt-2 flex items-center px-3 py-1 text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600">
                  <PlusCircle className="mr-1" size={16} /> Add Takeaway
                </button>
              </div>
            </>
          )}

          {/* Series Specific Fields */}
          {contentType === 'series' && (
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">Series Articles</h3>
              {data.articles.map((article: any, index: number) => (
                <div key={index} className="border border-gray-200 p-4 rounded-md mb-4 bg-gray-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-semibold">Article {index + 1}</h4>
                    <button onClick={() => handleRemoveArticle(index)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={20} /> Remove Article
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Title</label>
                      <input type="text" value={article.title} onChange={(e) => handleArticleChange(index, 'title', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Slug</label>
                      <input type="text" value={article.slug} onChange={(e) => handleArticleChange(index, 'slug', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Author</label>
                      <input type="text" value={article.author} onChange={(e) => handleArticleChange(index, 'author', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date</label>
                      <input type="date" value={article.date} onChange={(e) => handleArticleChange(index, 'date', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Excerpt</label>
                      <textarea value={article.excerpt} onChange={(e) => handleArticleChange(index, 'excerpt', e.target.value)} rows={2} className="w-full p-2 border border-gray-300 rounded-md"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Content</label>
                      <textarea value={article.content} onChange={(e) => handleArticleChange(index, 'content', e.target.value)} rows={4} className="w-full p-2 border border-gray-300 rounded-md"></textarea>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Image URL</label>
                      <input type="text" value={article.image} onChange={(e) => handleArticleChange(index, 'image', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={handleAddArticle} className="mt-2 flex items-center px-3 py-1 text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600">
                <PlusCircle className="mr-1" size={16} /> Add Article
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
