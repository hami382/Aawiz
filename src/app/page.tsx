import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home | Next.js App',
  description: 'Welcome to our Next.js 14 application with form validation, dashboard, and dark mode',
  keywords: ['next.js', 'react', 'typescript', 'dashboard', 'form'],
  openGraph: {
    title: 'Home | Next.js App',
    description: 'Welcome to our Next.js 14 application',
    type: 'website',
  },
};

export default function Home() {
  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 mt-16">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Aawiz App
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              A modern application with form validation, dashboard, and dark mode
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Form with Validation
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Experience our form with React Hook Form and Zod validation. 
                Includes real-time error messages and proper form handling.
              </p>
              <Link href="/form">
                <Button>Go to Form</Button>
              </Link>
            </Card>

            <Card>
              <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Dashboard
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                View data fetched from a public API. The dashboard displays 
                user information in a clean, responsive grid layout.
              </p>
              <Link href="/dashboard">
                <Button>Go to Dashboard</Button>
              </Link>
            </Card>
          </div>

          <Card>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              Features
            </h2>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Form validation with React Hook Form and Zod
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Dashboard with API data fetching
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Reusable UI components (Button, Card, Input)
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Dark/Light mode toggle
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Proper SEO metadata
              </li>
              <li className="flex items-center">
                <span className="mr-2">✓</span>
                Ready for Vercel deployment
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
