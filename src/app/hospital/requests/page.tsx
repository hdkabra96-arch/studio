import { PageHeader } from "@/components/page-header";

export default function RequestsPage() {
  return (
    <div>
      <PageHeader title="Blood & Organ Requests" subtitle="Create and manage requests." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Request management UI goes here.</p>
      </div>
    </div>
  );
}
