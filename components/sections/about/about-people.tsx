import { Container } from "@/components/ui/container";
import { leadershipProfiles, teamProfiles } from "@/data/about";
import { SectionHeading } from "../section-heading";
import { CompanyProfileCard } from "./company-profile-card";

const groups = [
  { id: "about-team", title: "Meet Our Team", profiles: teamProfiles, placeholderTitle: "Team profiles" },
  { id: "about-leadership", title: "Our Leadership", profiles: leadershipProfiles, placeholderTitle: "Leadership profiles" },
] as const;

export function AboutPeople() {
  return (
    <div className="home-section bg-white">
      <Container className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {groups.map(({ id, title, profiles, placeholderTitle }) => (
          <section key={id} aria-labelledby={id}>
            <SectionHeading id={id} title={title} />
            <div className="grid gap-4">
              {profiles.length
                ? profiles.map((profile) => (
                  <CompanyProfileCard key={profile.name} profile={profile} placeholderTitle={placeholderTitle} />
                ))
                : <CompanyProfileCard placeholderTitle={placeholderTitle} />}
            </div>
          </section>
        ))}
      </Container>
    </div>
  );
}
