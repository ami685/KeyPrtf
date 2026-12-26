import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const [firstName, ...lastName] = config.author.split(" ");

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen overflow-x-hidden")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 px-4 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p className="md:self-start mt-4 text-md sm:text-xl text-slate-500 dark:text-zinc-400 cursor-default">
                  Bonjour, je suis
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <h1
                  className={cn(
                    "-ml-[6px] leading-[1.1] text-transparent text-left",
                    "font-extrabold text-[clamp(3.25rem,18vw,4.5rem)] sm:text-7xl lg:text-8xl xl:text-9xl",
                    "cursor-default text-edge-outline font-display"
                  )}
                >
                  {firstName}
                  <br />
                  {lastName.join(" ")}
                </h1>
              </Blur>

              <Blur animate={!isLoading} delay={1.2}>
                <p className="md:self-start md:mt-4 md:max-w-[14rem] lg:max-w-[16rem] xl:max-w-[18rem] max-w-md text-md sm:text-xl text-slate-500 dark:text-zinc-400 cursor-default">
                  {config.tagline}
                </p>
              </Blur>
            </div>

            <div className="mt-8 flex flex-col gap-3 w-fit">
<Link href="https://resume-dc8dc5.tiiny.site/" target="_blank" rel="noopener noreferrer" className="flex-1">
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={24} />
                    <span>Télécharger mon CV</span>
                  </Button>
                </Box>
              </Link>

              <div className="md:self-start flex gap-3">
                <Link href="#contact">
                  <Button variant="outline">Me contacter</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;