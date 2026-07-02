import PageHeader from "@/components/PageHeader";
import ResultSection from "@/components/ResultSection";

export default function ProjectResultPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <PageHeader
        title="AI Generated Project Plan"
        description="This is a mock preview. In Week 3, students will connect it to a real API."
      />

      <div className="grid gap-6">
        <ResultSection title="Project Brief">
          This project helps users transform raw ideas into structured software plans.
        </ResultSection>

        <ResultSection title="Target Users">
          Students, startup founders, freelancers, and small business owners.
        </ResultSection>

        <ResultSection title="Main Features">
          <ul className="list-disc pl-5">
            <li>Create a new project idea</li>
            <li>Generate an AI project plan</li>
            <li>View project structure</li>
            <li>Save generated projects</li>
          </ul>
        </ResultSection>

        <ResultSection title="User Flow">
          User opens the app → enters an idea → generates plan → reviews result → saves project.
        </ResultSection>

        <ResultSection title="Database Tables">
          Projects table: id, title, idea, type, targetAudience, aiResult, createdAt.
        </ResultSection>

        <ResultSection title="Development Tasks">
          Build UI pages, create API endpoint, connect AI, save results to database, deploy online.
        </ResultSection>
      </div>
    </main>
  );
}
