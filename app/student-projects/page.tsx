import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { LearningLinks } from "@/components/sections/learning/learning-links";
import { StudentProjectCard } from "@/components/sections/learning/student-project-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { Container } from "@/components/ui/container";
import { studentProjectIdeas } from "@/data/student-projects";

const description = "Explore illustrative student project ideas across machine learning, AI, data science, analytics, Python, and web applications.";
export const metadata: Metadata = pageMetadata("/student-projects", { title: "Student Projects", description });

export default function StudentProjectsPage() {
  return (
    <>
      <Breadcrumbs path="/student-projects" schemaOnly/>
      <LearningHero label="Student Projects" title="Turn Your Knowledge Into Practical Projects" description={description}
        actions={[{ href: "#student-ideas", label: "Explore Project Ideas" }]} />
      <section id="student-ideas" className="home-section bg-white" aria-labelledby="student-ideas-title">
        <Container>
          <SectionHeading id="student-ideas-title" title="Student Project Ideas"
            description="Use these examples to practice planning, implementation, and evaluation with synthetic or appropriately licensed data." />
          <ul className="home-card-grid">
            {studentProjectIdeas.map((project) => <li key={project.title}><StudentProjectCard project={project} /></li>)}
          </ul>
        </Container>
      </section>
      <LearningLinks />
    </>
  );
}
