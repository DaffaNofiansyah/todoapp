'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export default function NewTaskPage() {
  const [title, setTitle] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    router.push('/');
    router.refresh();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Add New Task</h1>
      <form onSubmit={handleSubmit}>
        <input
          title="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          className="w-full p-3 bg-gray-800 rounded border border-gray-700 focus:outline-non focus:ring-2 focus:ring-blue-500 mb-4"
        />
        <div className="flex justify-end space-x-4">
          <Link href="/" className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
            Cancel
          </Link>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}