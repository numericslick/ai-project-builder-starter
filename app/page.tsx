import Link from "next/link";
import Button from "@/components/Button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <span className="mb-4 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          AI Project Builder
        </span>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
          Turn your idea into a complete project plan with AI
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Generate project briefs, features, user flows, UI pages, database tables,
          and development tasks from a simple idea.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/projects/new">
            <Button>Start Building</Button>
          </Link>
          <Link href="/projects/result">
            <Button variant="secondary">View Demo Result</Button>
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-3">
        {[
          "Enter your idea",
          "Generate the plan",
          "Build and improve",
        ].map((item, index) => (
          <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              {index + 1}
            </span>
            <h2 className="mt-5 text-xl font-bold text-slate-950">{item}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Replace this text with the final copy from your Figma design.
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
