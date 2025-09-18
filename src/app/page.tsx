import Link from "next/link";
import { ArrowRight, HeartHandshake, Hospital, ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roles = [
  {
    name: "Donor",
    description: "Be a hero. Donate blood or organs and save lives.",
    icon: <HeartHandshake className="size-12 text-primary" />,
    href: "/donor",
  },
  {
    name: "Hospital",
    description: "Find donors and manage urgent requests for your patients.",
    icon: <Hospital className="size-12 text-primary" />,
    href: "/hospital",
  },
  {
    name: "Admin",
    description: "Manage the platform, verify users, and oversee operations.",
    icon: <ShieldCheck className="size-12 text-primary" />,
    href: "/admin",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <HeartHandshake className="h-6 w-6 text-primary" />
          <span className="sr-only">Lifeline Link</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button variant="outline" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
                  Lifeline Link
                </h1>
                <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
                  Connecting donors, hospitals, and hope. Your journey to save lives starts here.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full pb-12 md:pb-24 lg:pb-32">
          <div className="container grid items-center justify-center gap-6 px-4 md:px-6 lg:grid-cols-3 lg:gap-10">
            {roles.map((role) => (
              <Card key={role.name} className="flex flex-col items-center justify-center text-center p-6 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="items-center">
                  {role.icon}
                  <CardTitle className="font-headline mt-4 text-2xl">{role.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{role.description}</p>
                  <Button asChild variant="link" className="mt-4 text-primary group">
                    <Link href={role.href} prefetch={false}>
                      Go to Dashboard
                      <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Lifeline Link. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
