import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard | Aawiz App',
  description: 'View data from public APIs in our dashboard',
  keywords: ['dashboard', 'data', 'api'],
  openGraph: {
    title: 'Dashboard | Aawiz App',
    description: 'View data from public APIs in our dashboard',
    type: 'website',
  },
};

// Fetch data from a public API
async function getUsers() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users', {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch users');
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

export default async function DashboardPage() {
  const users = await getUsers();

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Dashboard
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.length > 0 ? (
              users.map((user: any) => (
                <Card key={user.id} className="hover:shadow-lg transition-shadow">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {user.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Email:</span> {user.email}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Username:</span> {user.username}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Phone:</span> {user.phone}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Website:</span>{' '}
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {user.website}
                      </a>
                    </p>
                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        <span className="font-medium">Company:</span> {user.company?.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        <span className="font-medium">City:</span> {user.address?.city}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="col-span-full">
                <p className="text-center text-gray-600 dark:text-gray-400">
                  No data available. Please try again later.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

