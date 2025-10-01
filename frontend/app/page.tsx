import Link from 'next/link';
import TaskItem from './components/TaskItem';

const API_URL = process.env.API_URL || 'http://localhost:5000';

const getTasks = async () => {
  const res = await fetch(`${API_URL}/tasks`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return res.json();
}

export default async function HomePage() {
  const tasks = await getTasks();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          To-Do List
        </h1>
        <Link href="/new">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
            Add New Task
          </button>
        </Link>
      </div>

      <div className="space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task:any) => <TaskItem key={task.id} task={task} />)
        ) : (
          <p className="text-gray-400">No tasks yet. Add one!</p>
        )}
      </div>
    </div>
  );
}