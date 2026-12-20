import { Card, CardContent } from "@/components/ui/card";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-start gap-3 py-10">
        <h2 className="text-lg font-semibold text-navy">{title}</h2>
        <p className="max-w-xl text-sm text-muted">{description}</p>
        {action}
      </CardContent>
    </Card>
  );
}
