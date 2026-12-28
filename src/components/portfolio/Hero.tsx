import { useEffect, useRef } from "react";
import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroChips, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Magnetic } from "./Magnetic";
import { getGsap, hasMouse, motionAllowed } from "./motion";
import { SocialLinks } from "./SocialLinks";

/** Where each floating chip sits: around the arch edges, clear of the face. */
const chipPositions = ["-left-2 top-[52%]", "-right-2 top-[40%]", "left-[6%] bottom-[9%]"];

const archShape = "absolute inset-x-[6%] bottom-0 top-[12%] rounded-t-full";

function HeroVisual() {
  const { photo } = profile;
  const badgeText = `${profile.role} • `.toUpperCase();

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[19rem] sm:max-w-sm lg:max-w-none">
      <div data-depth="-5" className="absolute inset-0" aria-hidden="true">
        <div
          data-hero="arch"
          className={cn(archShape, "hero-intro translate-x-3 -translate-y-3 border border-foreground")}
        />
      </div>
      <div data-depth="6" className="absolute inset-0">
        <div data-hero="arch" className={cn(archShape, "hero-intro overflow-hidden bg-primary")}>
          {photo && !photo.cutout && (
            <img
              data-hero="photo"
              src={photo.url}
              alt={`Portrait of ${profile.name}`}
              width={photo.width}
              height={photo.height}
              fetchPriority="high"
              className="hero-intro size-full object-cover object-top"
            />
          )}
        </div>
      </div>
      {photo && photo.cutout && (
        <div data-depth="10" className="absolute inset-0">
          <img
            data-hero="photo"
            src={photo.url}
            alt={`Portrait of ${profile.name}`}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            className="hero-intro absolute inset-0 size-full object-contain object-bottom"
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-4 h-1/3 bg-linear-to-t from-background to-transparent"
      />

      {heroChips.length > 0 && (
        <div data-depth="15" className="absolute inset-0">
          <ul aria-label="Main technologies">
            {heroChips.slice(0, chipPositions.length).map((chip, index) => (
              <li
                key={chip}
                data-hero="float"
                className={cn(
                  "hero-intro absolute rounded-full border border-foreground/20 bg-background/55 px-3.5 py-1.5 font-mono text-xs text-foreground shadow-lg backdrop-blur-md",
                  chipPositions[index],
                )}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div data-depth="12" className="absolute inset-0" aria-hidden="true">
        <div
          data-hero="float"
          className="hero-intro absolute -right-3 bottom-[4%] size-24 rounded-full border border-foreground/20 bg-background/55 text-foreground shadow-lg backdrop-blur-md sm:size-28"
        >
          <svg data-hero="badge-spin" viewBox="0 0 120 120" className="size-full">
            <defs>
              <path id="hero-badge-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <text className="fill-current font-mono text-[11px] font-medium">
              <textPath href="#hero-badge-ring" textLength="270" lengthAdjust="spacing">
                {badgeText}
              </textPath>
            </text>
          </svg>
          <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const words = profile.name.split(" ");

  useEffect(() => {
    const el = root.current;
    if (!el || !motionAllowed()) return;
    const gsap = getGsap();

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          "[data-hero='letter']",
          { yPercent: 70, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06 },
        )
        .fromTo(
          "[data-hero='arch']",
          { scale: 0.75, opacity: 0, transformOrigin: "50% 100%" },
          { scale: 1, opacity: 1, duration: 0.9 },
          0.2,
        )
        .fromTo("[data-hero='photo']", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.6)
        .fromTo(
          "[data-hero='fade']",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          0.5,
        )
        .fromTo(
          "[data-hero='float']",
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
          0.9,
        );

      gsap.to("[data-hero='badge-spin']", {
        rotation: 360,
        duration: 24,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      gsap.to("[data-hero='backdrop']", {
        xPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 },
      });
    }, el);

    if (!hasMouse()) return () => ctx.revert();

    // Parallax: each layer drifts by its data-depth in pixels (15 at most).
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]")).map((layer) => ({
      depth: Number(layer.dataset["depth"]),
      x: gsap.quickTo(layer, "x", { duration: 0.6, ease: "power3.out" }),
      y: gsap.quickTo(layer, "y", { duration: 0.6, ease: "power3.out" }),
    }));
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      for (const layer of layers) {
        layer.x(nx * layer.depth);
        layer.y(ny * layer.depth);
      }
    };
    const leave = () => {
      for (const layer of layers) {
        layer.x(0);
        layer.y(0);
      }
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {profile.backdropWord && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden"
        >
          <span
            data-hero="backdrop"
            className="text-outline block translate-x-[6%] whitespace-nowrap font-display text-[clamp(8rem,27vw,26rem)] uppercase leading-[0.8]"
          >
            {profile.backdropWord}
          </span>
        </div>
      )}

      <div className="relative mx-auto grid max-w-5xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:pb-28 md:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div className="min-w-0">
          <p data-hero="fade" className="hero-intro font-mono text-sm text-brand">
            {profile.role} <span aria-hidden="true">/</span> {profile.focus}
          </p>
          <h1
            id="hero-title"
            aria-label={profile.name}
            className="mt-4 font-display text-[clamp(5rem,11vw,10rem)] font-normal uppercase leading-[0.9] text-foreground"
          >
            {words.map((word, wordIndex) => (
              <span key={wordIndex} aria-hidden="true">
                <span
                  className={cn(
                    "inline-block whitespace-nowrap",
                    wordIndex > 0 && wordIndex === words.length - 1 && "text-primary",
                  )}
                >
                  {Array.from(word).map((letter, letterIndex) => (
                    <span key={letterIndex} data-hero="letter" className="hero-intro inline-block">
                      {letter}
                    </span>
                  ))}
                </span>
                {wordIndex < words.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p
            data-hero="fade"
            className="hero-intro mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {profile.valueStatement}
          </p>
          <p
            data-hero="fade"
            className="hero-intro mt-4 flex items-center gap-1.5 font-mono text-xs text-muted-foreground"
          >
            <MapPin className="size-3.5" aria-hidden="true" />
            {profile.location}
          </p>

          <div data-hero="fade" className="hero-intro mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">Contact Me</a>
              </Button>
            </Magnetic>
            <SocialLinks />
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
