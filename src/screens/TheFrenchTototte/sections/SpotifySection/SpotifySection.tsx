import React, { useEffect, useRef } from "react";
import { Badge } from "../../../../components/ui/badge";

export const SpotifySection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#ebe0d8]/30 via-[#ebe0d8]/50 to-[#ebe0d8]/30 opacity-0"
    >
      <div className="container mx-auto max-w-6xl flex flex-col gap-12">
        
        {/* Card vide en haut */}
        <div className="w-full max-w-md mx-auto h-[400px]">
          <div className="bg-transparent border-2 border-[#30171B] w-full h-full">
            
          </div>
        </div>

        {/* Texte + badge  */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/*  titre + badge + partenariat */}
          <div className="flex flex-col gap-4 lg:w-1/2">
            <h2 className="text-4xl lg:text-5xl font-light text-[#2f171a] leading-tight">
              suçotez vos titres préférés
            </h2>

            
          </div>

          {/* description */}
          <div className="lg:w-1/2 flex flex-col">
            <p className="text-base text-[#81696c] leading-relaxed">
              En connectant votre tototte à votre smartphone par la
              technologie bluetooth,{" "}
              <span className="font-semibold text-[#2f171a]">
                dégustez vos morceaux
              </span>{" "}
              et vos vidéos préférées directement dans votre bouche
            </p>

            <div className="flex flex-col gap-2">
              <Badge
                variant="outline"
                className="inline-flex items-center gap-2 px-4 py-2 border-[#5d3f43] text-[#5d3f43]"
              >
                <img className="w-5 h-5" alt="Spotify" src="/mdi-spotify.svg" />
                <span className="font-medium">
                  Spotify Connect<sup>®</sup>
                </span>
              </Badge>
              <p className="text-sm text-[#81696c]">
                En partenariat exclusif avec Spotify
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
