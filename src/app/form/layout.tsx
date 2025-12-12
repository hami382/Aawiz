import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Form | Next.js App',
  description: 'Submit your contact information using our validated form',
  keywords: ['contact', 'form', 'validation'],
  openGraph: {
    title: 'Contact Form | Next.js App',
    description: 'Submit your contact information using our validated form',
    type: 'website',
  },
};

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

