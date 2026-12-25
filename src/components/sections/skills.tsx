"use client";

import { useEffect, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILL_GROUPS, SKILLS } from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";

/**
 * Skills are visible HTML until the keyboard scene is ready, and remain
 * available to assistive technology while the 3D keyboard is displayed.
 * Reduced motion, unavailable WebGL and scene failures keep the grid visible.
 */
const SkillsSection = () => {
  const { disable3D, ready } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={showGrid
        ? "flex w-full min-h-screen flex-col justify-center py-24"
        : "w-full h-screen md:h-[150dvh] pointer-events-none"}
    >
      <SectionHeader
        id="skills"
        title="Compétences"
        desc={
          showGrid
            ? "Outils, plateformes, design et méthodes"
            : "Indice : appuyez sur une touche"
        }
        className={showGrid ? "static mb-14" : undefined}
      />
      <div
        className={
          showGrid
            ? "mx-auto w-full max-w-5xl space-y-10 px-4"
            : "sr-only"
        }
      >
        {SKILL_GROUPS.map((group) => (
          <section key={group.title}>
            <h3 className="mb-4 text-center text-xl font-semibold">
              {group.title}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
              {group.skills.map((skillName) => {
                const skill = SKILLS[skillName];
                return (
                  <li
                    key={skill.name}
                    style={{ "--skill": skill.color } as CSSProperties}
                    className={cn(
                      "pointer-events-auto",
                      "group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl p-5",
                      "border border-border/60 bg-secondary/20 backdrop-blur-sm",
                      "transition-[transform,border-color,background-color,box-shadow] duration-300",
                      "hover:-translate-y-1 hover:border-[var(--skill)] hover:bg-secondary/40",
                      "hover:shadow-[0_10px_40px_-12px_var(--skill)]"
                    )}
                  >
                    <span
                      aria-hidden
                      style={{ background: "var(--skill)" }}
                      className="pointer-events-none absolute -top-6 h-16 w-16 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-70"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.icon}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      className="relative size-9 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110 md:size-11"
                    />
                    <span className="relative text-center text-xs font-medium text-foreground/80 transition-colors group-hover:text-foreground md:text-sm">
                      {skill.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
