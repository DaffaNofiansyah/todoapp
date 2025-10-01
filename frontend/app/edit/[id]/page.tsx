'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export default function EditTaskPage({ params }: { params: Promise<{ id: string }>}) {
  const [title, setTitle] = useState('');
  const router = useRouter();
  const { id } = use(params);

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`${API_URL}/tasks/${id}`);
      const task = await res.json()
      setTitle(task.title);
    };
    if (id) {
      fetchTask();
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    router.push('/');
    router.refresh();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Edit Task</h1>
      <form onSubmit={handleSubmit}>
        <input
          title="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 bg-gray-800 rounded border border-gray-700 focus:outline-non focus:ring-2 focus:ring-blue-500 mb-4"
        />
        <div className="flex justify-end space-x-4">
          <Link href="/" className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
            Cancel
          </Link>
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Update Task
          </button>
        </div>
      </form>
    </div>
  );
}