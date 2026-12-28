import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

import { SocialLinks } from "./SocialLinks";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-28">
        <p className="font-mono text-sm text-primary">
          {profile.role} <span aria-hidden="true">/</span> {profile.focus}
        </p>
        <h1
          id="hero-title"
          className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {profile.valueStatement}
        </p>
        <p className="mt-4 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden="true" />
          {profile.location}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href="#projects">
              View Projects
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Contact Me</a>
          </Button>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
