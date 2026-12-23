export interface MyLink {
  url: string;
  title: string;
}

export interface ProfessionalLink extends MyLink {
  eventName: "github_click" | "linkedin_click" | "resume_download";
}

export interface HeroLink extends ProfessionalLink {
  icon?: React.ReactElement;
}

export interface MobileMenuProps {
  links: MyLink[];
}

export interface Project {
  title: string;
  projectType: string;
  imageUrl: string;
  description: string;
  problem: string;
  architecture: string;
  technologyUsed: string[];
  liveLink?: string;
  githubLink?: string;
}

export interface Job {
  fromDate: string;
  toDate: string;
  title: string;
  company: string;
  description: string;
}

export interface Degree {
  level: string;
  concentration: string;
  university: string;
  graduationYear: number;
  graduated?: boolean;
  logo?: string;
}

export interface CopyButtonProps {
  text: string;
  label?: string;
}
