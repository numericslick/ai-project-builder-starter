import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { mockProjects } from "@/data/mockProjects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <PageHeader
        title="Projects"
        description="View your saved AI-generated project plans."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}
