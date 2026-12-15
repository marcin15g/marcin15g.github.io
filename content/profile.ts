// All page content lives here. Edit this file to update the site.

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  company: string;
  start: string; // YYYY-MM
  end: string | null; // null = present
  points: string[];
  tech?: string[];
};

export type Project = {
  name: string;
  context: string;
  summary: string;
  points: string[];
  tags: string[];
  link?: Link;
};

export type SkillGroup = { name: string; items: string[] };

export type Course = { name: string; date: string };

export type Certification = {
  name: string;
  issuer: string;
  date: string; // YYYY-MM
  credential: Link;
};

export type Education = {
  degree: string;
  school: string;
  start: string;
  end: string;
};

export const profile = {
  name: "Marcin Grzebyk",
  role: "Senior Software Engineer",
  tagline:
    "I build full-stack financial applications and AI tooling for software teams, using TypeScript, React, Node.js, and AWS.",
  siteUrl: "https://marcin15g.github.io",
  links: {
    github: "https://github.com/marcin15g",
    linkedin: "https://www.linkedin.com/in/marcin-grzebyk-28949b1a1",
  },
  about: [
    "I'm a Senior Software Engineer at GFT Technologies, building financial applications for a global vehicle brand. I started in ad tech and now take features from stakeholder requirements through API design to the UI.",
    "Away from the keyboard you'll find me looking after my terrariums, riding motorcycles, or gaming.",
  ],
  startedYear: 2018,
};

export const experience: Role[] = [
  {
    title: "Senior Software Engineer",
    company: "GFT Technologies",
    start: "2023-10",
    end: null,
    points: [
      "Build full-stack features for vehicle financing, credit, insurance, and warranties across markets.",
      "Design reusable React components and REST API contracts with backend teams; work with client stakeholders on requirements and estimation.",
      "Owned the architecture of an internal AI engineering platform and led its staged rollout.",
    ],
    tech: ["TypeScript", "React", "Node.js", "AWS"],
  },
  {
    title: "Experienced Software Engineer",
    company: "GFT Technologies",
    start: "2022-05",
    end: "2023-10",
    points: [
      "Developed an internal credit risk platform that lets bank staff capture data, run calculations and generate compliant credit-granting reports.",
      "Designed REST API contracts and wrote end-to-end tests with WebdriverIO and Cucumber.",
    ],
    tech: ["Angular", "NgRx", "Redux", "PrimeNG", "WebdriverIO", "Cucumber"],
  },
  {
    title: "Full Stack Developer",
    company: "GumGum",
    start: "2021-10",
    end: "2022-05",
    points: [
      "Built tracking logic for ad visibility and user engagement (clicks, hovers) on an ad automation platform.",
      "Modernised the JavaScript and Node.js codebase and added tests for an internal ad rendering tool.",
    ],
    tech: ["JavaScript", "Node.js"],
  },
  {
    title: "Junior Full Stack Developer",
    company: "JustPremium",
    start: "2020-10",
    end: "2021-07",
    points: [
      "Contributed to Prebid.js and built responsive ad formats and automated ad rendering checks.",
    ],
    tech: ["JavaScript", "Angular", "Express", "PostgreSQL", "AWS S3"],
  },
  {
    title: "Support Engineer",
    company: "JustPremium",
    start: "2019-12",
    end: "2020-10",
    points: [
      "Supported publisher integrations and wrote cross-browser JavaScript for viewability and click tracking.",
    ],
    tech: ["JavaScript", "CSS"],
  },
  {
    title: "Junior Support Developer",
    company: "WSoft",
    start: "2018-12",
    end: "2019-12",
    points: [
      "Aligned ads on client websites, wrote simple JavaScript and provided technical support.",
    ],
  },
];

export const coreStack = ["TypeScript", "React", "Node.js", "AWS"];

export const featuredProject = {
  name: "AI engineering platform",
  context: "GFT Technologies · featured work",
  summary:
    "I designed and delivered a platform that turns requests from engineering tools into pull request reviews, vulnerability fixes, and small code changes.",
  scope: [
    { value: "11", label: "AWS services" },
    { value: "6", label: "ways to start a run" },
  ],
  points: [
    {
      title: "Meet developers where they work",
      detail: "The platform accepts work from chat, the CLI, Jira, Azure DevOps, GitHub pull request mentions, and recurring schedules.",
    },
    {
      title: "Make scheduled runs predictable",
      detail: "I built a scheduler that handles daylight saving time, uses optimistic locking to prevent overlapping updates, and pauses schedules after repeated failures.",
    },
    {
      title: "Keep access scoped to the team",
      detail: "I built self-service team access and role-based permissions that control which repositories an agent can reach.",
    },
  ],
};

export const projects: Project[] = [
  {
    name: "AI news publishing pipeline",
    context: "Personal project · public",
    summary:
      "A scheduled Claude agent collects and summarises AI stories. It opens a pull request with that day’s digest.",
    points: [
      "GitHub Actions validates each digest and only auto-merges changes that add news files.",
      "The static build publishes the archive and RSS feed on GitHub Pages.",
    ],
    tags: ["Next.js", "Claude Code", "GitHub Actions", "RSS"],
    link: { label: "Open the live digest", href: "/news/" },
  },
  {
    name: "Credit risk platform",
    context: "GFT Technologies · 2022–2023",
    summary:
      "An internal banking app for capturing data, running calculations and producing compliant credit reports.",
    points: [
      "Angular frontend with NgRx state management and PrimeNG components.",
      "REST API contracts designed together with the backend team.",
      "End-to-end tests with WebdriverIO and Cucumber.",
    ],
    tags: ["Angular", "NgRx", "PrimeNG", "WebdriverIO"],
  },
  {
    name: "Prebid.js contributions",
    context: "JustPremium · 2020–2021",
    summary:
      "Work on the open-source header bidding library used across the ad tech industry.",
    points: [
      "Added supply-chain object support to the JustPremium bidder adapter.",
    ],
    tags: ["JavaScript", "Open source", "Ad tech"],
    link: { label: "View my Prebid.js pull request", href: "https://github.com/prebid/Prebid.js/pull/7506" },
  },
  {
    name: "Ad QA screenshot tool",
    context: "JustPremium · 2020–2021",
    summary:
      "An internal QA tool that checks how ads actually render on publisher sites.",
    points: [
      "Drives headless Chrome to capture screenshots of live ads automatically.",
      "Later extended to store results in AWS S3.",
    ],
    tags: ["Node.js", "Headless Chrome", "AWS S3"],
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Angular", "NgRx / Redux", "HTML & CSS", "Ink (CLI/TUI)"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "NestJS", "Python", "REST API design", "OpenAPI / contract-first APIs", "Event-driven architecture", "Webhooks", "GitHub Apps / GitHub API", "Redis", "Server-Sent Events", "SQL"],
  },
  {
    name: "Cloud & delivery",
    items: ["AWS", "Serverless (AWS Lambda)", "DynamoDB data modelling", "SQS", "EventBridge", "CloudWatch & EMF metrics", "Secrets Manager / SSM", "GitHub Actions", "Jenkins", "Concourse", "Git"],
  },
  {
    name: "AI engineering",
    items: ["Claude Code", "Codex CLI", "Codex SDK", "Amazon Bedrock AgentCore", "Azure OpenAI", "Agentic automation", "AI agent orchestration", "Agent skills & prompt engineering", "LLM usage & cost tracking", "AI-driven development"],
  },
  {
    name: "Testing",
    items: ["Jest", "React Testing Library", "WebdriverIO", "Cucumber", "k6 load testing"],
  },
  {
    name: "Security, architecture & process",
    items: ["AWS Cognito", "OAuth 2.0 / PKCE", "Role-based access control", "Architecture & design reviews (ADRs)", "Feature flags & staged rollouts", "Requirements & estimation", "Jira & Bitbucket"],
  },
];

export const certifications: Certification[] = [
  {
    name: "Claude Architect Foundation",
    issuer: "Anthropic",
    date: "2026-12",
    credential: {
      label: "Verify on Credly",
      href: "https://www.credly.com/badges/59067695-a6b1-4963-a3c6-a2040997a8eb/public_url",
    },
  },
];

export const courses: Course[] = [
  { name: "AI_devs 4: Builders", date: "2026-04" },
  { name: "AI_devs 3: Agents Reloaded", date: "2025-06" },
];

export const education: Education[] = [
  {
    degree: "Computer Engineering, Bachelor's degree",
    school: "Rzeszów University of Technology",
    start: "2017-10",
    end: "2021-07",
  },
  {
    degree: "IT Technician, Computer Science",
    school: "Electronic School Group in Rzeszów",
    start: "2013-09",
    end: "2017-06",
  },
];
