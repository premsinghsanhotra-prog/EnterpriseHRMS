import Breadcrumb from "@/components/ui/breadcrumb/breadcrumb";

interface PageHeaderProps {
  title: string;
  description?: string;
}

export default function PageHeader({
  title,
  description,
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      <Breadcrumb
        title={title}
        description={description}
      />
    </div>
  );
}