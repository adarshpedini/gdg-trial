import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3">
        <Link className="font-bold tracking-tight text-slate-950" href="/">
          GDG Trial
        </Link>
        <Navbar />
      </div>
    </header>
  );
}
