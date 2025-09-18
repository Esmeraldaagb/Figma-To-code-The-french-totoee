import React, { useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";

export const HeroSection = (): JSX.Element => {
  const heroRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);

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

    if (heroRef.current) observer.observe(heroRef.current);
    if (productRef.current) observer.observe(productRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/texture.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Hero product image (PLACÉ AVANT LE TEXTE) */}
      <div
        ref={productRef}
        className="relative z-10 opacity-0 transform translate-y-10 mb-16"
      >
        <div className="relative">
          <img
            src="/header.png"
            alt="The French Tototte"
            className="w-80 sm:w-[28rem] lg:w-[36rem] h-auto mx-auto transform hover:scale-110 transition-transform duration-700 animate-spin-slow"
          />

          {/* Floating elements */}
          <div className="absolute -top-8 -left-8 w-6 h-6 bg-[#5d3f43] rounded-full animate-pulse"></div>
          <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-[#d4c2b8] rounded-full animate-pulse delay-300"></div>
        </div>
      </div>

      {/* Main content */}
      <div
        ref={heroRef}
        className="relative z-10 text-center max-w-4xl mx-auto opacity-0"
      >
        {/* Main headline */}
        <div className="relative mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light text-[#2f171a] leading-tight mb-8">
            <span className="block">pour ceux qui osent</span>
            <span className="block">être différents</span>
          </h1>
        </div>

        {/* CTA Button */}
        <Button
          variant="ghost"
          className="bg-white/80 hover:bg-white text-[#5d3f43] px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          découvrir
        </Button>

        {/* Connecting line */}
        <div className="w-px h-32 bg-gradient-to-b from-[#2f171a] to-transparent mx-auto mt-12"></div>
      </div>

      {/* Brand name */}
      <div className="mt-12 text-center">
        <h2 className="text-2xl sm:text-3xl font-light text-[#5d3f43]">
          the french tototte<sup className="text-lg">®</sup>
        </h2>
      </div>
    </section>
  );
};
