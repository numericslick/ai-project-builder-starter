import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-slate-950">
          AI Builder
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
          <Link href="/dashboard" className="hover:text-slate-950">
            Dashboard
          </Link>
          <Link href="/projects" className="hover:text-slate-950">
            Projects
          </Link>
          <Link href="/projects/new" className="hover:text-slate-950">
            Create
          </Link>
        </nav>
      </div>
    </header>
  );
}
