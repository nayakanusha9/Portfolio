import type { SimpleIcon } from "simple-icons";
import {
  siAccenture,
  siApachemaven,
  siCoursera,
  siCss,
  siDocker,
  siFastapi,
  siFigma,
  siFlask,
  siGit,
  siGithub,
  siGithubactions,
  siHelm,
  siHtml5,
  siJenkins,
  siJavascript,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siPostgresql,
  siPython,
  siReact,
  siTensorflow,
  siYolo,
} from "simple-icons";

import {
  techIconFallbacks,
  type TechIconData,
} from "@/lib/tech-icon-fallbacks";

function toTechIcon(icon: SimpleIcon): TechIconData {
  return {
    title: icon.title,
    slug: icon.slug,
    hex: icon.hex,
    path: icon.path,
  };
}

const bundledIcons: Record<string, TechIconData> = {
  siReact: toTechIcon(siReact),
  siPython: toTechIcon(siPython),
  siJavascript: toTechIcon(siJavascript),
  siHtml5: toTechIcon(siHtml5),
  siCss: toTechIcon(siCss),
  siFastapi: toTechIcon(siFastapi),
  siFlask: toTechIcon(siFlask),
  siDocker: toTechIcon(siDocker),
  siKubernetes: toTechIcon(siKubernetes),
  siJenkins: toTechIcon(siJenkins),
  siApachemaven: toTechIcon(siApachemaven),
  siHelm: toTechIcon(siHelm),
  siGithubactions: toTechIcon(siGithubactions),
  siGithub: toTechIcon(siGithub),
  siPostgresql: toTechIcon(siPostgresql),
  siMysql: toTechIcon(siMysql),
  siMongodb: toTechIcon(siMongodb),
  siTensorflow: toTechIcon(siTensorflow),
  siYolo: toTechIcon(siYolo),
  siGit: toTechIcon(siGit),
  siFigma: toTechIcon(siFigma),
  siLinux: toTechIcon(siLinux),
  siAccenture: toTechIcon(siAccenture),
  siCoursera: toTechIcon(siCoursera),
};

export function getTechIcon(key: string): TechIconData | undefined {
  return bundledIcons[key] ?? techIconFallbacks[key];
}
