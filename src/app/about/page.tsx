import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  academics,
  closing,
  describePlatform,
  highlights,
  leadership,
  profile,
  recognition,
  toolbox,
} from "@/features/about/about-content";
import { AboutHero } from "@/features/about/about-hero";
import { AboutSection, FactList, StepList, TagList } from "@/features/about/about-section";
import { courseRepository } from "@/lib/courses";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About",
  description:
    "Varshitha Anand Babu: computer science student, co-builder of FaceAidAI, an AI app used by 100+ people, 1800-rated chess player, and creator of ProCoder Learning platform.",
  alternates: { canonical: routes.about },
};

export default async function AboutPage() {
  const courses = await courseRepository.getCourses();
  const lessonCount = courses.reduce((total, course) => total + course.lessons.length, 0);

  return (
    <>
      <AboutHero
        name={profile.name}
        tagline={profile.tagline}
        classOf={profile.classOf}
        intro={profile.intro}
        highlights={[...highlights, { value: String(courses.length), label: "free courses on ProCoder Learning, a site I created" }]}
      />

      <Container className="pb-8">
        <AboutSection id="leadership" title={leadership.title}>
          <blockquote className="border-l-2 border-accent pl-5 text-2xl font-medium leading-snug tracking-tight text-balance">
            {leadership.lede}
          </blockquote>
          <div className="mt-10 space-y-9">
            {leadership.blocks.map((block) => (
              <div key={block.heading}>
                <h3 className="font-semibold">{block.heading}</h3>
                <p className="mt-2 text-lg leading-8 text-foreground/90">{block.body}</p>
                {block.steps && <StepList steps={block.steps} label={`How ${block.heading} fits together`} />}
              </div>
            ))}
          </div>
        </AboutSection>

        <AboutSection id="platform" title="What I'm building now">
          <p className="text-lg leading-8 text-foreground/90">{describePlatform(courses.length, lessonCount)}</p>
          <div className="mt-6">
            <ButtonLink href={routes.courses} variant="outline">
              Explore the courses
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </AboutSection>

        <AboutSection id="recognition" title="Recognition">
          <FactList facts={recognition} />
        </AboutSection>

        <AboutSection id="academics" title="Academics">
          <FactList facts={academics} />
        </AboutSection>

        <AboutSection id="toolbox" title="Toolbox">
          <TagList items={toolbox} label="Languages, tools and methods" />
        </AboutSection>

        <AboutSection id="next" title="What's next">
          <p className="text-lg leading-8 text-foreground/90">{closing.plan}</p>
          <p className="mt-4 text-lg leading-8 text-foreground/90">{closing.invitation}</p>
          <div className="mt-6">
            <ButtonLink href={routes.contact}>
              Get in touch
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </AboutSection>
      </Container>
    </>
  );
}
