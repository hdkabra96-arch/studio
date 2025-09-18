import { PageHeader } from "@/components/page-header";

export default function HistoryPage() {
  return (
    <div>
      <PageHeader title="Donation History" subtitle="Your complete record of donations." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Donation history list goes here.</p>
      </div>
    </div>
  );
}
