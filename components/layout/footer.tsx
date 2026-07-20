import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

import { mainNavItems } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";
import { contactPlaceholder } from "@/content/placeholders/contact";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

const socialLinks = [
  { label: "Email", href: `mailto:${contactPlaceholder.email}`, icon: Mail },
  { label: "GitHub", href: siteConfig.social.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-subtle bg-background/80 backdrop-blur-xl">
      <Container className="py-12 lg:py-14">
        <div className="flex flex-col items-center gap-10 text-center lg:gap-12">
          <div className="space-y-2">
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-80 focus-ring rounded-sm"
            >
              {siteConfig.name}
            </Link>
            <p className="text-sm text-muted">
              Computer Science Graduate | Cloud & AI Enthusiast
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) =>
              href ? (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    target={label === "Email" ? undefined : "_blank"}
                    rel={label === "Email" ? undefined : "noopener noreferrer"}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full glass",
                      "text-muted transition-all duration-300",
                      "hover:text-foreground hover:shadow-premium focus-ring"
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.5} />
                  </Link>
                </li>
              ) : null
            )}
          </ul>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} {siteConfig.author.name}. All rights reserved.
          </p>
          <Link
            href="#hero"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium text-muted",
              "transition-colors hover:text-foreground focus-ring rounded-sm"
            )}
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
