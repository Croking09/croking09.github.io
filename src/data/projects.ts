import { technologies as tech } from "@/data/technologies";
import type { Project } from "@/types";

import mdEditorImg from "@/assets/projects/markdown-editor.webp";
import crokingPasteImg from "@/assets/projects/croking-paste.webp";
import padelInRioImg from "@/assets/projects/padel-in-rio.webp";
import decagenImg from "@/assets/projects/decagen.webp";
import agentToolkitImg from "@/assets/projects/agent-toolkit.webp";

export const projects: Project[] = [
  {
    id: "padel-in-rio",
    title: "Padel in Rio Web",
    description: "Página oficial del club Padel in Rio.",
    techStack: [tech.nextjs, tech.supabase, tech.ts, tech.tailwindcss],
    url: "https://github.com/Croking09/padel-in-rio-web/",
    image: padelInRioImg,
  },
  {
    id: "agent-toolkit",
    title: "Agent Toolkit",
    description: "Guía de uso de agentes. Skills y flujo de trabajo.",
    techStack: [tech.chatgpt, tech.claude],
    url: "https://github.com/Croking09/agent-toolkit",
    image: agentToolkitImg,
  },
  {
    id: "decagen",
    title: "DeCA-GEN",
    description: "Herramienta para gestión de cartas de porte digitales.",
    techStack: [tech.angular, tech.firebase, tech.ts],
    url: "https://deca.hernandezmartinez.net",
    image: decagenImg,
  },
  {
    id: "md-editor",
    title: "Markdown Editor",
    description: "Editor de Markdown PWA multiplataforma.",
    techStack: [tech.react, tech.ts, tech.tailwindcss],
    url: "https://github.com/Croking09/markdown-editor",
    image: mdEditorImg,
  },
  {
    id: "croking-paste",
    title: "Croking Paste",
    description: "Clon de PokePaste con Firebase.",
    techStack: [tech.react, tech.tailwindcss, tech.firebase],
    url: "https://github.com/Croking09/croking-paste",
    image: crokingPasteImg,
  },
];
