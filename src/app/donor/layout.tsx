import Link from "next/link";
import { Home, MapPin, History, User, Bell } from "lucide-react";

const navItems = [
  { href: "/donor", icon: Home, label: "Home" },
  { href: "/donor/nearby", icon: MapPin, label: "Nearby" },
  { href: "/donor/history", icon: History, label: "History" },
  { href: "/donor/profile", icon: User, label: "Profile" },
];

export default function DonorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <h1 className="text-xl font-headline font-semibold">Lifeline Link</h1>
        <div className="flex items-center gap-2">
            <Link href="#">
                <Bell className="size-5 text-muted-foreground" />
            </Link>
            <Link href="/">
                <div className="size-8 rounded-full bg-primary" />
            </Link>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 pb-24">{children}</main>
      <footer className="fixed bottom-0 left-0 right-0 z-10 border-t bg-background/95 backdrop-blur-sm">
        <nav className="grid h-16 grid-cols-4 items-center justify-center text-xs">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
