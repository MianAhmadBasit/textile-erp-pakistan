import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 py-16">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal">
          Pakistani textile manufacturing
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Textile ERP
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          One connected system for buying, making, selling, and reporting — with
          PKR, Asia/Karachi, traceable stock, and double-entry finance.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/login">
            <Button size="lg">Sign in</Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="outline">
              Open dashboard shell
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
