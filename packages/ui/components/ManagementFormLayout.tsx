import type { ReactNode } from 'react';
import { Header } from './Header';

type ManagementFormLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function ManagementFormLayout({
  title,
  description,
  children,
}: ManagementFormLayoutProps) {
  return (
    <main className="min-h-screen bg-ink-50 text-ink-950">
      <div className="mx-auto w-full">
        <Header title={title} description={description} />
        <div className="px-8 py-10">
          <div className="mt-6 rounded-xl border border-ink-300 bg-white p-8">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
