import React, { useEffect, useRef } from "react";

export const PlugSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const plugsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === plugsRef.current) {
              const plugs = entry.target.querySelectorAll('.plug-item');
              plugs.forEach((plug, index) => {
                setTimeout(() => {
                  plug.classList.add('animate-fade-up');
                }, index * 100);
              });
            } else {
              entry.target.classList.add('animate-fade-in');
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (plugsRef.current) observer.observe(plugsRef.current);

    return () => observer.disconnect();
  }, []);

  const plugImages = [
    "/image.png", "/image-1.png", "/image-2.png", "/image-3.png",
    "/image-4.png", "/image-5.png", "/image-6.png", "/image-7.png"
  ];

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Plug Images Row */}
        <div ref={plugsRef} className="flex justify-center items-end mb-16 space-x-2 sm:space-x-4 overflow-x-auto pb-4">
          {plugImages.map((src, index) => (
            <div 
              key={index} 
              className="plug-item opacity-0 transform translate-y-8 flex-shrink-0 relative group"
            >
              <div className="w-16 sm:w-20 lg:w-24 h-32 sm:h-40 lg:h-48 relative">
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-[#2f171a]/20 rounded-full blur-sm"></div>
                
                {/* Plug Image */}
                <img 
                  src={src} 
                  alt={`Plug ${index + 1}`}
                  className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 sm:w-16 lg:w-20 h-auto object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Statistics and Description */}
        <div ref={sectionRef} className="opacity-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            {/* Statistics */}
            <div className="lg:col-span-1 space-y-8">
              <div className="text-center lg:text-left">
                <div className="text-5xl lg:text-6xl font-bold text-[#2f171a] mb-2">30</div>
                <p className="text-sm text-[#81696c] font-medium">
                  Saveurs disponibles
                </p>
              </div>
              
              <div className="text-center lg:text-left">
                <div className="text-5xl lg:text-6xl font-bold text-[#2f171a] mb-2">11</div>
                <p className="text-sm text-[#81696c] font-medium">
                  Vertus<br />médicinales
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2">
              <p className="text-base text-[#81696c] leading-relaxed max-w-lg">
                Laissez-vous tenter par les saveurs des différents plugs et{" "}
                <span className="font-semibold text-[#2f171a]">
                  découvrez un monde de délices
                </span>
                {" "}pour chaque envie.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};