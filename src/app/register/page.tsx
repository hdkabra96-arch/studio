import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HeartHandshake } from "lucide-react";
import { RegisterForm } from "./components/register-form";

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/" className="flex items-center justify-center" prefetch={false}>
          <HeartHandshake className="h-6 w-6 text-primary" />
          <span className="sr-only">Lifeline Link</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Register</CardTitle>
            <CardDescription>
              Create an account to start your journey with Lifeline Link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RegisterForm />
             <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Link href="/login" className="underline">
                Login
                </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
