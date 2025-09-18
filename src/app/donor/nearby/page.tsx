import { PageHeader } from "@/components/page-header";

export default function NearbyPage() {
  return (
    <div>
      <PageHeader title="Nearby Locations" subtitle="Find donation centers and hospitals near you." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Map integration goes here.</p>
      </div>
    </div>
  );
}
