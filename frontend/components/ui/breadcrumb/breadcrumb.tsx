interface BreadcrumbProps {
  title: string;
  description?: string;
}

export default function Breadcrumb({
  title,
  description,
}: BreadcrumbProps) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

      {description && (
        <p className="mt-2 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}