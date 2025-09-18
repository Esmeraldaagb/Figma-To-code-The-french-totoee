import React, { useEffect, useRef } from "react";

export const TestimonialsSection = (): JSX.Element => {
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
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl lg:text-6xl font-light text-[#2f171a] mb-8 leading-tight">
          ils ont suçoté,<br />
          ils ont adoré
        </h2>

        <p className="text-base text-[#5d3f43] leading-relaxed max-w-2xl mx-auto">
          Nos totottes sont utilisées par les plus grands de ce monde et si vous
          voulez mon avis ce n'est pas un hasard
        </p>
      </div>
    </section>
  );
};