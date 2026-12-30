import type { Technology } from "@/types";

export const technologies = {
  js: { name: "JavaScript", logo: "devicon:javascript" },
  ts: { name: "TypeScript", logo: "devicon:typescript" },
  tailwindcss: { name: "Tailwind CSS", logo: "logos:tailwindcss-icon" },
  react: { name: "React", logo: "logos:react" },
  nextjs: { name: "Next.js", logo: "logos:nextjs-icon" },
  angular: { name: "Angular", logo: "logos:angular-icon" },
  astro: { name: "Astro", logo: "logos:astro-icon" },
  nodejs: { name: "Node.js", logo: "logos:nodejs-icon" },
  java: { name: "Java", logo: "logos:java" },
  spring: { name: "Spring", logo: "logos:spring-icon" },
  psql: { name: "PostgreSQL", logo: "logos:postgresql" },
  supabase: { name: "Supabase", logo: "logos:supabase-icon" },
  firebase: { name: "Firebase", logo: "logos:firebase-icon" },
  chatgpt: { name: "ChatGPT", logo: "lobehub:openai" },
  claude: { name: "Claude", logo: "lobehub:claude-color" },
  git: { name: "Git", logo: "logos:git-icon" },
} as const satisfies Record<string, Technology>;

export type Skill = (typeof technologies)[keyof typeof technologies];
