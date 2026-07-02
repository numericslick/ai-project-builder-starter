import Link from "next/link";
import { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {project.type}
        </span>
        <span className="text-xs text-slate-500">{project.createdAt}</span>
      </div>

      <h3 className="text-xl font-bold text-slate-950">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>

      <Link href="/projects/result" className="mt-5 inline-block text-sm font-semibold text-blue-600">
        View Project →
      </Link>
    </div>
  );
}
