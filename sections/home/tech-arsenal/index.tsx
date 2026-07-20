"use client";

import {
  techSkillGroups,
  TECH_SKILL_CATEGORY_ORDER,
  type TechCategoryGroup,
} from "@/content/placeholders/tech-arsenal";
import { TechSkillCard } from "@/components/tech/tech-skill-card";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";

function TechCategorySection({ group }: { group: TechCategoryGroup }) {
  return (
    <Reveal>
      <section aria-labelledby={`tech-category-${group.id}`}>
        <div className="mb-5 flex items-center gap-4">
          <h3
            id={`tech-category-${group.id}`}
            className="shrink-0 text-sm font-semibold tracking-tight text-foreground/90"
          >
            {group.label}
          </h3>
          <div className="h-px flex-1 bg-gradient-to-r from-border-subtle via-accent/20 to-transparent" />
        </div>

        <div className="grid grid-cols-2 gap-3 pb-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-4">
          {group.items.map((tech) => (
            <TechSkillCard key={tech.id} tech={tech} />
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export function TechArsenalSection() {
  const orderedGroups = TECH_SKILL_CATEGORY_ORDER.map((label) =>
    techSkillGroups.find((group) => group.label === label)
  ).filter((group): group is TechCategoryGroup => Boolean(group));

  return (
    <Section
      id="tech-arsenal"
      aria-label="Technical Skills"
      className="section-alt"
    >
      <Container>
        <SectionHeader
          label="Technical Skills"
          title="Technical Skills"
          description="A collection of technologies I've used across academic projects, internships, and hands-on engineering experience."
        />

        <div className="section-stack space-y-12 lg:space-y-14">
          {orderedGroups.map((group) => (
            <TechCategorySection key={group.id} group={group} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
