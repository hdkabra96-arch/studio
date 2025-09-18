import { PageHeader } from "@/components/page-header";

export default function ProfilePage() {
  return (
    <div>
      <PageHeader title="My Profile" subtitle="Manage your personal information and health details." />
      <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
        <p className="text-muted-foreground">User profile and health form goes here.</p>
      </div>
    </div>
  );
}
