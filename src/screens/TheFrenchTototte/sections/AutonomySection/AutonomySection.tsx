import React, { useEffect, useRef } from "react";

export const AutonomySection = (): JSX.Element => {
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
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-light text-[#2f171a] leading-tight">
              suçotez sans<br />soucis
            </h2>

            <p className="text-base text-[#81696c] leading-relaxed">
              La tototte offre une{" "}
              <span className="font-semibold text-[#2f171a]">
                autonomie impressionnante
              </span>
              {" "}de 50 heures de suçotage grâce à sa batterie au lithium, assurant
              ainsi{" "}
              <span className="font-semibold text-[#2f171a]">
                des heures de plaisir ininterrompu
              </span>
              {" "}pour encore plus de confort et de tranquillité.
            </p>
          </div>

          {/* Center Image */}
          <div className="flex justify-center">
            <img
              className="w-full max-w-md h-auto object-contain transform hover:scale-105 transition-transform duration-500"
              alt="Autonomie"
              src="/trasnface-1.png"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div>
              <div className="text-5xl lg:text-6xl font-bold text-[#2f171a] mb-2">
                50h
              </div>
              <p className="text-sm text-[#81696c] font-medium">
                de suçotage Bluetooth<br />
                sans interruption
              </p>
            </div>

            <p className="text-base text-[#81696c] leading-relaxed">
              Grâce aux{" "}
              <span className="font-semibold text-[#2f171a]">
                technologies sans contact
              </span>
              {" "}profitez d'une recharge rapide sur son socle à induction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};