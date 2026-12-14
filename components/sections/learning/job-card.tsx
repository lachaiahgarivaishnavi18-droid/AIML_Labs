import type { PublishedJob } from "@/data/jobs";
import { LearningCard, LearningList } from "./learning-card";

export function JobCard({ job }: { job: PublishedJob }) {
  return (
    <LearningCard title={job.title} description={job.description}
      action={{ href: "#career-enquiry", label: "Apply" }}>
      <dl className="learning-card-details">
        <div><dt>Department</dt><dd>{job.department}</dd></div>
        {job.location && <div><dt>Location</dt><dd>{job.location}</dd></div>}
        {job.employmentType && <div><dt>Employment Type</dt><dd>{job.employmentType}</dd></div>}
        <div><dt>Experience</dt><dd>{job.experience}</dd></div>
        <div><dt>Required Skills</dt><dd><LearningList items={job.skills} /></dd></div>
      </dl>
    </LearningCard>
  );
}
