import { useState } from "react";
import { Download, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navLinks, profile } from "@/data/portfolio";

import { Magnetic } from "./Magnetic";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="shrink-0 text-base font-semibold tracking-tight text-foreground">
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {profile.resumeUrl && (
            <Magnetic className="hidden sm:inline-flex">
              <Button asChild size="sm">
                <a href={profile.resumeUrl} download>
                  <Download aria-hidden="true" />
                  Download Resume
                </a>
              </Button>
            </Magnetic>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Sections"
          className="border-t border-border bg-background lg:hidden"
        >
          <ul className="mx-auto max-w-5xl px-5 py-3 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-3 text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {profile.resumeUrl && (
              <li className="pt-2 sm:hidden">
                <Button asChild size="sm" className="w-full">
                  <a href={profile.resumeUrl} download>
                    <Download aria-hidden="true" />
                    Download Resume
                  </a>
                </Button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
