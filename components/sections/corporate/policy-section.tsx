import type { PolicyTopic } from "@/data/legal-policies";
import { HomeLink } from "../home-link";
import { CorporateContact } from "./corporate-contact";

export function PolicySection({ topic }: { topic: PolicyTopic }) {
  return (
    <section id={topic.id} aria-labelledby={`${topic.id}-heading`}>
      <h2 id={`${topic.id}-heading`}>{topic.title}</h2>
      {topic.paragraphs.map((text) => <p key={text}>{text}</p>)}
      {topic.items && <ul className="project-feature-list">{topic.items.map((item) => <li key={item}>{item}</li>)}</ul>}
      {topic.links && <div className="flex flex-wrap gap-x-4">
        {topic.links.map(({ href, label }) => <HomeLink key={href} href={href}>{label}</HomeLink>)}
      </div>}
      {topic.contact && <CorporateContact includeHr={topic.id === "privacy-contact"} />}
    </section>
  );
}
