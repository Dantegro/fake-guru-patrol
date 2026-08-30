import type { ReactNode } from 'react';

type PlaceholderPanelProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function PlaceholderPanel({
  title,
  subtitle,
  children,
}: PlaceholderPanelProps) {
  return (
    <section className="screen">
      <header className="screen-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      <div className="screen-body">{children}</div>
    </section>
  );
}
