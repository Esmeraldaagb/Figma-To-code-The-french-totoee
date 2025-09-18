import React, { useEffect, useRef } from "react";
import { Badge } from "../../../../components/ui/badge";

export const MynthosSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 opacity-0">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Mynthos Logo */}
          <div className="flex justify-center lg:justify-start">
            <img
              className="w-64 h-auto object-contain transform hover:scale-105 transition-transform duration-500"
              alt="Le Jus de Mynthos"
              src="/mynthos.svg"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-light text-[#2f171a] leading-tight">
                le jus de<br />mynthos
              </h2>

              <Badge
                variant="outline"
                className="border-[#5d3f43] text-[#5d3f43] px-4 py-2"
              >
                Collaboration exclusive
              </Badge>
            </div>

            <p className="text-base text-[#81696c] leading-relaxed">
              Découvrez l'exclusivité : la fusion inédite entre{" "}
              <span className="font-semibold text-[#2f171a]">
                Le Jus de Mynthos
              </span>
              {" "}et{" "}
              <span className="font-light text-[#2f171a]">
                the french tototte®
              </span>
              , offrant un goût rare et recherché. Une collaboration qui révèle
              l'essence de l\'excellence et de l'originalité, à
              savourer sans plus attendre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};