import React, { useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";

export const TechnologySection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-[#ebe0d8]/20 to-transparent">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Product Image */}
        <div ref={imageRef} className="text-center mb-16 opacity-0">
          <img 
            src="/mask-1.svg" 
            alt="The French Tototte Technology" 
            className="w-full max-w-2xl mx-auto h-auto transform hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Technology Title */}
        <div ref={sectionRef} className="text-center mb-16 opacity-0">
          <h2 className="text-4xl lg:text-6xl font-light text-[#2f171a] mb-8">
            technologie<br />
            plug'n'tote<sup className="text-2xl">®</sup>
          </h2>
          
          {/* Connecting line */}
          <div className="w-px h-24 bg-gradient-to-b from-[#2f171a] to-transparent mx-auto"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-4xl mx-auto">
          <div className="space-y-6">
            <p className="text-base text-[#81696c] leading-relaxed">
              La tototte est équipée de la{" "}
              <span className="font-semibold text-[#2f171a]">
                technologie plug'n'tote
              </span>
              , permettant de changer de plug à volonté, offrant ainsi un
              accès à une{" "}
              <span className="font-semibold text-[#2f171a]">
                gamme infinie de saveurs de suçotage
              </span>
              {" "}pour satisfaire tous les goûts.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-base text-[#81696c] leading-relaxed">
              Cette technologie vous permet de changer en un clin d'œil
              de saveur pour{" "}
              <span className="font-semibold text-[#2f171a]">
                voyager du bout des lèvres
              </span>
              .
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <Button
            variant="ghost"
            className="bg-white/80 hover:bg-white text-[#5d3f43] px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Découvrir les saveurs
          </Button>
        </div>
      </div>
    </section>
  );
};