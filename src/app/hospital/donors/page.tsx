import { PageHeader } from "@/components/page-header";

export default function DonorsPage() {
  return (
    <div>
      <PageHeader title="Available Donors" subtitle="Search and filter for compatible donors." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Donor search and filtering UI goes here.</p>
      </div>
    </div>
  );
}
