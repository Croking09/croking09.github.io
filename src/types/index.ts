import type { ImageMetadata } from "astro";
import type { Skill } from "@/data/technologies";

export interface NavbarItem {
  id: string;
  label: string;
}

export type IconName = `${"devicon" | "logos" | "lobehub"}:${string}`;

export interface Technology {
  name: string;
  logo: IconName;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: Skill[];
  url: string;
  image: ImageMetadata;
}

export interface SocialLink {
  name: string;
  url: string;
  logo: IconName;
}
