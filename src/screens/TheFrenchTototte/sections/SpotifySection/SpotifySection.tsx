import React, { useEffect, useRef } from "react";
import { Badge } from "../../../../components/ui/badge";

export const SpotifySection = (): JSX.Element => {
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
    <section 
      ref={sectionRef} 
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#ebe0d8]/30 via-[#ebe0d8]/50 to-[#ebe0d8]/30 opacity-0"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Spotify Interface */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-1 shadow-lg">
              <img
                className="w-full h-auto rounded-xl"
                alt="Spotify Interface"
                src="/spotify.png"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl lg:text-5xl font-light text-[#2f171a] leading-tight">
              suçotez vos titres préférés
            </h2>

            <div className="space-y-6">
              <div>
                <Badge
                  variant="outline"
                  className="inline-flex items-center gap-2 px-4 py-2 border-[#5d3f43] text-[#5d3f43] mb-2"
                >
                  <img
                    className="w-5 h-5"
                    alt="Spotify"
                    src="/mdi-spotify.svg"
                  />
                  <span className="font-medium">
                    Spotify Connect<sup>®</sup>
                  </span>
                </Badge>
                <p className="text-sm text-[#81696c]">
                  En partenariat exclusif avec Spotify
                </p>
              </div>

              <p className="text-base text-[#81696c] leading-relaxed">
                En connectant votre tototte à votre smartphone par la
                technologie bluetooth,{" "}
                <span className="font-semibold text-[#2f171a]">
                  dégustez vos morceaux
                </span>
                {" "}et vos vidéos préférées directement dans votre bouche
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};