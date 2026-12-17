import type { ReactNode } from 'react';
import Link from 'next/link';
import { Header } from './Header';

type ManagementListLayoutProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  right?: ReactNode;
  tabs?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  actionLabel?: string;
  actionHref?: string;
  mainClassName?: string;
  containerClassName?: string;
};

export function ManagementListLayout({
  title,
  description,
  eyebrow,
  right,
  tabs,
  children,
  footer,
  actionLabel,
  actionHref,
  mainClassName = 'min-h-screen bg-ink-50 text-ink-950',
  containerClassName = 'mx-auto w-full',
}: ManagementListLayoutProps) {
  const action =
    actionLabel && actionHref ? (
      <Link
        href={actionHref}
        className="inline-flex items-center justify-center rounded-md bg-lime-300 px-4 py-2 text-sm font-semibold text-ink-950 shadow-sm transition hover:bg-lime-200"
      >
        {actionLabel}
      </Link>
    ) : null;

  return (
    <main className={mainClassName}>
      <div className={containerClassName}>
        <Header
          title={title}
          description={description}
          eyebrow={eyebrow}
          right={right ?? action}
        />
        {tabs}
        {children}
        {footer}
      </div>
    </main>
  );
}
