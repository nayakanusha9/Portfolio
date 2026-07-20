import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `${siteConfig.author.name} — resume and professional background.`,
};

export default function ResumePage() {
  return (
    <Container className="section-padding">
      <header className="max-w-2xl">
        <p className="label-mono mb-4">Resume</p>
        <h1 className="heading-lg">Professional background</h1>
        <p className="body-lg mt-4">
          Download or view my full resume below.
        </p>
      </header>

      <div className="section-stack overflow-hidden rounded-2xl border border-border-subtle bg-surface/40">
        <object
          data="/resume.pdf"
          type="application/pdf"
          className="min-h-[80vh] w-full"
          aria-label={`${siteConfig.author.name} resume`}
        >
          <p className="p-8 text-muted">
            Unable to display PDF.{" "}
            <a href="/resume.pdf" className="link-underline text-foreground">
              Download the resume
            </a>{" "}
            instead.
          </p>
        </object>
      </div>
    </Container>
  );
}
