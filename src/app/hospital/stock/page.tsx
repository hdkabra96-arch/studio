import { PageHeader } from "@/components/page-header";

export default function StockPage() {
  return (
    <div>
      <PageHeader title="Stock Management" subtitle="Track blood units and organ availability." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">Stock management UI goes here.</p>
      </div>
    </div>
  );
}
