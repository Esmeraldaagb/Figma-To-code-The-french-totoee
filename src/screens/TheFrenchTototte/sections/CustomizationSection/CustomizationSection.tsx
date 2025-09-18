import React, { useState, useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const CustomizationSection = (): JSX.Element => {
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [selectedOrnament, setSelectedOrnament] = useState(0);
  const [selectedPack, setSelectedPack] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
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

  const finishOptions = [
    { gradient: "bg-gradient-to-br from-[#ffe7db] to-[#eecdbf]", name: "Rose Gold" },
    { gradient: "bg-gradient-to-br from-[#dbf2ff] to-[#bfc7ee]", name: "Bleu" },
    { gradient: "bg-gradient-to-br from-[#f6f6f6] to-[#d8d8d8]", name: "Argent" },
    { gradient: "bg-gradient-to-br from-[#99969f] to-[#484848]", name: "Noir" },
  ];

  const ornamentOptions = [
    { color: "bg-[#017ad7]", name: "Saphir" },
    { color: "bg-[#35e0c1]", name: "Émeraude" },
    { color: "bg-[#ff5eab]", name: "Rubis" },
    { color: "bg-[#2c3b39]", name: "Obsidienne" },
  ];

  const packOptions = [
    {
      title: "Pack Starter",
      description: "3 saveurs de découverte",
      price: "Offert",
      originalPrice: null,
    },
    {
      title: "Pack Suçoteur",
      description: "6 saveurs",
      price: "29€",
      originalPrice: null,
    },
    {
      title: "Pack Suçoteur Pro",
      description: "12 saveurs + 1 jus de Mynthos",
      price: "49€",
      originalPrice: "60€",
    },
  ];

  const carouselImages = ["/1.png", "/2.png", "/3.png"];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-[#eff2fd]/50 opacity-0">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Product Carousel */}
          <div className="order-2 lg:order-1">
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-square relative">
                <img
                  src={carouselImages[currentImageIndex]}
                  alt="Product"
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                
                {/* Navigation buttons */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
                  onClick={prevImage}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
                  onClick={nextImage}
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>

                {/* Dots indicator */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        index === currentImageIndex ? 'bg-[#2f171a]' : 'bg-[#2f171a]/25'
                      }`}
                      onClick={() => setCurrentImageIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="order-1 lg:order-2 space-y-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-light text-[#2f171a] mb-4 leading-tight">
                personnalisez votre tototte
              </h2>
              <p className="text-base text-[#81696c] leading-relaxed">
                Vous allez créer la tototte idéale pour vous.<br />
                À chacun son expérience, à chacun sa tototte.
              </p>
            </div>

            {/* Finition */}
            <div className="space-y-4">
              <h3 className="text-2xl lg:text-3xl font-light text-[#2f171a]">finition</h3>
              <p className="text-sm text-[#81696c]">Choisissez votre favorite</p>
              
              <div className="flex space-x-3">
                {finishOptions.map((option, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className={`w-12 h-12 rounded-full p-0 hover:bg-transparent transition-all duration-200 ${
                      index === selectedFinish ? 'ring-2 ring-[#2f171a] ring-offset-2' : ''
                    }`}
                    onClick={() => setSelectedFinish(index)}
                  >
                    <div className={`w-10 h-10 rounded-full ${option.gradient} shadow-inner`} />
                  </Button>
                ))}
              </div>
            </div>

            {/* Ornement */}
            <div className="space-y-4">
              <h3 className="text-2xl lg:text-3xl font-light text-[#2f171a]">ornement</h3>
              <p className="text-sm text-[#81696c]">Choisissez votre pierre précieuse</p>
              
              <div className="flex space-x-3">
                {ornamentOptions.map((option, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className={`w-12 h-12 rounded-full p-0 hover:bg-transparent transition-all duration-200 ${
                      index === selectedOrnament ? 'ring-2 ring-[#2f171a] ring-offset-2' : ''
                    }`}
                    onClick={() => setSelectedOrnament(index)}
                  >
                    <div className={`w-10 h-10 rounded-full ${option.color} shadow-inner`} />
                  </Button>
                ))}
              </div>
            </div>

            {/* Pack Saveur */}
            <div className="space-y-4">
              <h3 className="text-2xl lg:text-3xl font-light text-[#2f171a]">pack saveur</h3>
              <p className="text-sm text-[#81696c]">Choisissez votre pack de saveurs</p>
              
              <div className="space-y-2">
                {packOptions.map((pack, index) => (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      index === selectedPack ? 'ring-2 ring-[#2f171a] ring-offset-1' : ''
                    }`}
                    onClick={() => setSelectedPack(index)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-[#2f171a] text-lg">{pack.title}</h4>
                          <p className="text-sm text-[#81696c]">{pack.description}</p>
                        </div>
                        <div className="text-right">
                          {pack.originalPrice && (
                            <div className="text-xs text-[#81696c] line-through">{pack.originalPrice}</div>
                          )}
                          <div className="font-medium text-[#2f171a]">{pack.price}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};