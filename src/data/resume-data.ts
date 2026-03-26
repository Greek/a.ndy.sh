import { GitHubIcon } from "@/components/icons/GithubIcon";
import { LinkedInIcon } from "@/components/icons/LinkedinIcon";

export interface EducationEntry {
  school: string;
  link: string;
  degree: string;
  start: string;
  end: string;
}

export interface SocialEntry {
  name: string;
  url: string;
  icon: any;
}

export interface WorkEntry {
  company: string;
  link: string;
  badges?: string[];
  title: string;
  description: Description[];
  start: string;
  end: string;
}

export interface ProjectEntry {
  title: string;
  techStack: string[];
  description: string;
  link: { label: string; href: string };
}

export interface Description {
  text: string;
}

export interface IResumeData {
  name: string;
  initials: string;
  location: { label: string; link: string };

  about: string;
  summary: string;
  avatarUrl: any;
  personalWebsiteUrl: string;
  contact: {
    email: string;
    tel: string;
    socials: SocialEntry[];
  };
  education: EducationEntry[];
  work: WorkEntry[];
  skills: string[];
  projects: ProjectEntry[];
}

export const RESUME_DATA: IResumeData = {
  name: "Andreas P.",
  initials: "AP",
  location: {
    label: "Maryland, United States",
    link: "https://www.google.com/maps/place/Maryland",
  },
  about: "Student specializing in full-stack web development.",
  summary:
    "I'm a Computer Science student at Towson University, with a focus on web development and cybersecurity. I love to code, among other things ;P",
  avatarUrl: "/images/headshot.jpg",
  personalWebsiteUrl: "https://a.ndy.sh",
  contact: {
    email: "a@ndy.sh",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/Greek",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/~andreas/",
        icon: LinkedInIcon,
      },
    ] as SocialEntry[],
  },
  education: [
    // {
    //   school: "Towson University",
    //   link: "https://towson.edu",
    //   degree: "Bachelors of Computer and Information Sciences",
    //   start: "2023",
    //   end: "2027",
    // },
  ] as EducationEntry[],
  work: [
    {
      company: "Uber Technologies, Inc.",
      link: "https://uber.com/",
      title: "UberSTAR SWE Intern",
      description: [
        {
          text: "Improved Uber's <a href='https://www.uber.com/us/en/eligible-vehicles/'>Eligible Vehicles</a> page by migrating 4K+ LOC and adding a new Electric Vehicles filter, driving Uber's sustainability goals. Also squashed a bunch of bugs, and found a bug that turned into an incident... 🙃.",
        },
      ],
      start: "May 2025",
      end: "August 2025",
    },
    {
      company: "SecurEd Inc.",
      link: "https://secured.team/",
      title: "Junior Software Developer",
      description: [
        {
          text: "Worked on <a href='https://clark.center'>CLARK</a>, a platform for distributing free cybersecurity curriculum curated by educators. Supported by the <a target='_blank' href='https://nsa.gov'>National Security Agency</a>, <a target='_blank' href='https://www.nsa.gov/Academics/Centers-of-Academic-Excellence/'>NCAE-C</a>, and <a href='https://clark.center/c/nccp'>NCCP Curriculum</a> programs.",
        },
      ],
      start: "January 2024",
      end: "May 2025",
    },
    {
      company: "Ington",
      link: "https://ington.net/",
      badges: ["Remote"],
      title: "Software Engineer",
      start: "Mar 2023",
      end: "Nov 2023",
      description: [
        {
          text: "Built a processing system responsible for handling transactions and spinning up server instances using the Stripe API, and Pterodactyl.",
        },
      ],
    },
  ] as WorkEntry[],
  skills: [
    "JavaScript",
    "TypeScript",
    "Python",
    "React/Next.js",
    "Node.js",
    "Express",
    "tRPC",
  ] as string[],
  projects: [
    {
      title: "TUrnUp",
      techStack: ["TypeScript", "Next.JS", "Go", "gRPC"],
      description: "Towson University events calendar aggregator.",
      link: {
        label: "TUrnUp",
        href: "https://turnup.ndy.sh/",
      },
    },
    {
      title: "Paypath",
      techStack: ["TypeScript", "Full Stack", "Next.JS", "tRPC"],
      description: "Sell access to your Discord servers using Stripe.",
      link: {
        label: "Paypath",
        href: "https://paypath.app/",
      },
    },
    {
      title: "Linkguru",
      description: "A free and revamped shortlink platform for the modern day.",
      techStack: ["TypeScript", "Express", "Next.JS", "Full Stack"],
      link: {
        label: "Linkguru",
        href: "https://linkguru.app/",
      },
    },
  ] as ProjectEntry[],
} as IResumeData;
