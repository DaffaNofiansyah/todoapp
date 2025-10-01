'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export default function TaskItem({ task }: {task:any}) {
  const router = useRouter();

  const toggleComplete = async () => {
    await fetch(`${API_URL}/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_completed: !task.is_completed }),
    });
    router.refresh();
  };

  const deleteTask = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      await fetch(`${API_URL}/tasks/${task.id}`, {
        method: 'DELETE',
      });
      router.refresh();
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg flex items-center justify-between transition-colors duration-300">
      <div className='flex items-center space-x-4'>
        <input
          title='taskItem'
          type='checkbox'
          checked={task.is_completed}
          onChange={toggleComplete}
          className="h-5 w-5 rounded text-blue-500 bg-gray-700 border-gray-600 focus:ring-blue-600"
        />
        <span className={`${task.is_completed ? 'line-through text-gray-500' : ''}`}>
          {task.title}
        </span>
      </div>

      <div className="flex items-center space-x-3">
        <Link href={`/edit/${task.id}`}>
          <button className="text-yellow-400 hover-text-yellow-300">Edit</button>
        </Link>
        <button onClick={deleteTask} className="text-red-500 hover-text-red-400">Delete</button>
      </div>
    </div>
  )
}