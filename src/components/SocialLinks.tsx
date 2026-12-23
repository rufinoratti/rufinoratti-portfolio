import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import ExternalLink from "@/components/ExternalLink";
import { profile } from "@/data/profile";

export default function SocialLinks() {
  return (
    <>
      <ExternalLink href={profile.github} className="button button-outline">
        <GithubIcon />
        GitHub
      </ExternalLink>
      <ExternalLink href={profile.linkedin} className="button button-outline">
        <LinkedinIcon />
        LinkedIn
      </ExternalLink>
    </>
  );
}
