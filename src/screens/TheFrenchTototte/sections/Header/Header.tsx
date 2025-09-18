import React, { useState, useEffect } from "react";
import { Button } from "../../../../components/ui/button";

export const Header = (): JSX.Element => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo French Flag */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-6 relative overflow-hidden rounded-sm">
              <div className="absolute inset-0 flex">
                <div className="w-1/3 bg-[#003cb2]"></div>
                <div className="w-1/3 bg-white"></div>
                <div className="w-1/3 bg-[#f63c52]"></div>
              </div>
            </div>
            <span className="text-lg font-medium text-[#2f171a] hidden sm:block">
              the french tototte®
            </span>
          </div>

          {/* CTA Button */}
          <Button className="bg-[#5d3f43] hover:bg-[#4a2f32] text-white px-6 py-2 rounded-md transition-all duration-200 hover:scale-105">
            Acheter
          </Button>
        </div>
      </div>
    </header>
  );
};