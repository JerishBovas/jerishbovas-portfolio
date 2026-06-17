import {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Code2,
  LayoutGrid,
  Server,
  Smartphone,
  Cloud,
  Wrench,
  Database,
  ExternalLink,
  Apple,
  Play,
  type LucideIcon,
} from "lucide-react";

/* X (Twitter) isn't in lucide's current set as the new logo — supply our own */
export function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const socialMap: Record<string, LucideIcon | typeof XIcon> = {
  github: Github,
  linkedin: Linkedin,
  twitter: XIcon,
  instagram: Instagram,
  youtube: Youtube,
  mail: Mail,
};

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = socialMap[name] ?? ExternalLink;
  return <Cmp className={className} />;
}

const skillMap: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutGrid,
  server: Server,
  smartphone: Smartphone,
  cloud: Cloud,
  wrench: Wrench,
  database: Database,
};

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = skillMap[name] ?? Code2;
  return <Cmp className={className} />;
}

const linkMap: Record<string, LucideIcon | typeof XIcon> = {
  github: Github,
  live: ExternalLink,
  appstore: Apple,
  playstore: Play,
};

export function LinkIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = linkMap[name] ?? ExternalLink;
  return <Cmp className={className} />;
}
