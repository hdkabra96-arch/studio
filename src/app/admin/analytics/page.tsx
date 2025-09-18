import { PageHeader } from "@/components/page-header";

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader title="Analytics" subtitle="Detailed analytics and reporting." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Analytics content goes here.</p>
      </div>
    </div>
  );
}