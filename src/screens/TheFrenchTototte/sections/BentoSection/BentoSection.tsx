import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const BentoSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".bento-card");
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-fade-up");
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const bentoCards = [
    {
      id: "elegante",
      className: "col-span-1 row-span-2",
      bgColor: "bg-white",
      content: (
        <div className="relative h-full p-6">
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <h3 className="text-xl md:text-2xl font-light text-[#2f171a] mb-3 leading-tight">
              élégante et sophistiquée
            </h3>
            <p className="text-sm text-[#81696c]">
              Design raffiné et ornements exclusifs pour une expérience de
              vapotage distinguée et élégante
            </p>
          </div>
          <img
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-auto object-cover"
            alt="Élégante"
            src="/transcote-1.png"
          />
        </div>
      ),
    },
    {
      id: "hebergement",
      className: "col-span-1 row-span-1",
      bgColor: "bg-[#ebe0d8]",
      content: (
        <div className="relative h-full p-6">
          <img className="w-6 h-16 mb-6" alt="Server" src="/mask.png" />
          <h3 className="text-lg font-light text-[#2f171a] mb-3 leading-tight">
            hébergement<br />100% français
          </h3>
          <p className="text-sm text-[#81696c]">
            Notre site web est hébergé en france grâce à notre partenaire
            o2switch
          </p>
        </div>
      ),
    },
    {
      id: "personnalisable",
      className: "col-span-1 md:col-span-2 row-span-1",
      bgColor: "bg-white",
      content: (
        <div className="relative h-full p-6 md:p-8">
          <img
            className="absolute inset-0 w-full h-full object-cover rounded-lg"
            alt="Personnalisable"
            src="/image-14.png"
          />
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <h3 className="text-2xl md:text-3xl font-light text-[#2f171a] mb-3">
              personnalisable
            </h3>
            <p className="text-sm text-[#81696c] max-w-xs">
              Ornements et accessoires premium pour créer une vapoteuse unique
              qui reflète votre style personnel
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "made-in-france",
      className: "col-span-1 row-span-1",
      bgColor: "bg-white",
      content: (
        <div className="relative h-full p-6">
          <div className="mb-6">
            <img
              className="w-32 h-12 object-cover opacity-80"
              alt="Made in France"
              src="/image-15.png"
            />
          </div>
          <h3 className="text-xl md:text-2xl font-light text-[#2f171a] mb-3">
            made in france
          </h3>
          <p className="text-sm text-[#81696c]">
            Savoir-faire français pour une expérience de suçotage authentique
            et exceptionnelle
          </p>
        </div>
      ),
    },
    {
      id: "innovante",
      className: "col-span-1 row-span-1",
      bgColor: "bg-white",
      content: (
        <div className="relative h-full p-6">
          <h3 className="text-xl md:text-2xl font-light text-[#2f171a] mb-3">
            innovante
          </h3>
          <p className="text-sm text-[#81696c] mb-6">
            Technologies de pointe offrant une expérience de suçotage
            révolutionnaire et inégalée.
          </p>
          <img
            className="absolute bottom-0 right-0 w-2/3 h-auto object-cover"
            alt="Innovation"
            src="/0115-1.png"
          />
        </div>
      ),
    },
    {
      id: "savoureuse",
      className: "col-span-1 md:col-span-2 row-span-1",
      bgColor: "bg-[#eff2fd]",
      content: (
        <div className="relative h-full p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-light text-[#2f171a] mb-3">
            savoureuse
          </h3>
          <p className="text-sm text-[#81696c] max-w-xs mb-6">
            Palette de saveurs exquises pour une expérience de suçotage
            délicieusement satisfaisante et immersive.
          </p>
          <img
            className="absolute bottom-0 right-0 w-1/2 h-auto object-cover"
            alt="Saveurs"
            src="/0279-1.png"
          />
        </div>
      ),
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-fr">
          {bentoCards.map((card) => {
            // inversion gauche/droite avec order sur desktop
            let orderClass = "";
            switch (card.id) {
              case "elegante":
              case "hebergement":
                orderClass = "md:order-1"; // cartes à gauche
                break;
              default:
                orderClass = "md:order-2"; // cartes à droite
            }

            return (
              <Card
                key={card.id}
                className={`${card.className} ${card.bgColor} ${orderClass} rounded-2xl overflow-hidden relative min-h-[200px] md:min-h-[250px] bento-card opacity-0 transform translate-y-8 hover:scale-[1.02] transition-all duration-300 hover:shadow-lg`}
              >
                <CardContent className="p-0 h-full relative">
                  {card.content}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
