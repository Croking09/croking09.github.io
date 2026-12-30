import type { IconName } from "@/types";

export function iconUrl(icon: IconName) {
  const [set, name] = icon.split(":");
  const cdn = "https://cdn.jsdelivr.net";
  switch (set) {
    case "lobehub":
      return `${cdn}/npm/@lobehub/icons-static-svg@1.107.0/icons/${name}.svg`;
    case "devicon":
      return `${cdn}/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;
    case "logos":
      return `${cdn}/gh/gilbarbara/logos@main/logos/${name}.svg`;
    default:
      throw new Error(`Unknown icon: ${icon}`);
  }
}
