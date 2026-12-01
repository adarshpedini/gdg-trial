import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/login", label: "Sign in" },
];

export function Navbar() {
  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {links.map((link) => (
        <Link
          className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
          href={link.href}
          key={link.href}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
