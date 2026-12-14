import Image from "next/image";
import { UserRound } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { CompanyProfile } from "@/data/about";

export function CompanyProfileCard({ profile, placeholderTitle }: {
  profile?: CompanyProfile;
  placeholderTitle: string;
}) {
  return (
    <Card className="about-profile-card h-full" data-placeholder={!profile}>
      <div className="about-profile-avatar">
        {profile?.image
          ? <Image src={profile.image} alt="" fill sizes="96px" className="rounded-control object-cover" />
          : <UserRound size={30} aria-hidden="true" />}
      </div>
      <div className="min-w-0">
        {!profile && <p className="about-status">Profile placeholder</p>}
        <h3>{profile?.name ?? placeholderTitle}</h3>
        {profile ? (
          <>
            <p className="font-medium text-violet">{profile.designation}</p>
            {profile.background && <p className="mt-2 text-muted">{profile.background}</p>}
            <p className="mt-2 text-muted">{profile.biography}</p>
            {profile.expertise?.length ? <p className="mt-2 text-muted"><strong>Expertise</strong> {profile.expertise.join(", ")}</p> : null}
            {profile.responsibilities?.length ? <p className="mt-2 text-muted"><strong>Responsibilities</strong> {profile.responsibilities.join(", ")}</p> : null}
            <div className="flex flex-wrap gap-x-4">
              {profile.linkedIn && <a className="home-text-link" href={profile.linkedIn}>LinkedIn<span className="sr-only"> for {profile.name}</span></a>}
              {profile.contact && <a className="home-text-link" href={profile.contact}>Contact<span className="sr-only"> {profile.name}</span></a>}
            </div>
          </>
        ) : <p className="mt-2 text-muted">Profiles will be added once approved for publication.</p>}
      </div>
    </Card>
  );
}
