import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center gap-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
        Welcome
      </p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
        Your Next.js project is ready.
      </h1>
      <p className="max-w-2xl text-lg leading-8 text-slate-600">
        Start building your app here. Explore the example pages or open the
        dashboard to see the starter layout.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/dashboard">Open dashboard</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/about">About this project</Link>
        </Button>
      </div>
    </section>
  );
}
