import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import StatCard from "@/components/StatCard";
import { mockProjects } from "@/data/mockProjects";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <PageHeader
        title="Dashboard"
        description="Overview of your AI-generated project plans."
      />

      <div className="grid gap-6 md:grid-cols-3">
        <StatCard label="Total Projects" value="3" description="Created project ideas" />
        <StatCard label="AI Plans" value="3" description="Generated plan previews" />
        <StatCard label="Saved Ideas" value="3" description="Stored mock ideas" />
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold text-slate-950">Recent Projects</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {mockProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
