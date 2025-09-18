import { PageHeader } from "@/components/page-header";

export default function UsersPage() {
  return (
    <div>
      <PageHeader title="Manage Users" subtitle="View, edit, and verify user accounts." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">User management table goes here.</p>
      </div>
    </div>
  );
}