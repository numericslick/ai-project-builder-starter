"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Input from "@/components/Input";
import PageHeader from "@/components/PageHeader";
import Textarea from "@/components/Textarea";

export default function CreateProjectPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    projectName: "",
    projectIdea: "",
    projectType: "",
    targetAudience: "",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.projectName || !formData.projectIdea) {
      alert("Please fill in the project name and project idea.");
      return;
    }

    // Week 3: replace this with a real API call.
    router.push("/projects/result");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <PageHeader
        title="Create New Project"
        description="Enter your project idea and generate a structured AI project plan."
      />

      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <Input
          label="Project Name"
          name="projectName"
          value={formData.projectName}
          placeholder="Example: Restaurant Ordering App"
          onChange={handleChange}
        />

        <Textarea
          label="Project Idea"
          name="projectIdea"
          value={formData.projectIdea}
          placeholder="Describe your idea clearly..."
          onChange={handleChange}
        />

        <Input
          label="Project Type"
          name="projectType"
          value={formData.projectType}
          placeholder="Web App, Mobile App, Dashboard..."
          onChange={handleChange}
        />

        <Input
          label="Target Audience"
          name="targetAudience"
          value={formData.targetAudience}
          placeholder="Students, business owners, restaurants..."
          onChange={handleChange}
        />

        <Button type="submit">Generate AI Plan</Button>
      </form>
    </main>
  );
}
