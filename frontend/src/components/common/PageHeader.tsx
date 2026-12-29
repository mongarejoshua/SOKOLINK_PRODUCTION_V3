interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
}

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <header className="page-header mb-4">
      {eyebrow && <p className="page-eyebrow mb-2">{eyebrow}</p>}
      <h1 className="page-title mb-2">{title}</h1>
      {description && <p className="lead text-secondary mb-0">{description}</p>}
    </header>
  );
}
