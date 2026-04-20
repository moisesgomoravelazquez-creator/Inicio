import { PageHeader, EmptyState } from "@/components/ui";

export default function ComingSoon({
  title,
  eyebrow,
  description,
}: {
  title: string;
  eyebrow: string;
  description: string;
}) {
  return (
    <div className="space-y-5">
      <PageHeader eyebrow={eyebrow} title={title} />
      <div className="px-5">
        <EmptyState
          title="En construcción"
          hint={description}
        />
      </div>
    </div>
  );
}
