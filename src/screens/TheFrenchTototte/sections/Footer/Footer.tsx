import React from "react";
import { Button } from "../../../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select";
import { Store } from "lucide-react";

export const Footer = (): JSX.Element => {
  const cartItems = [
    {
      name: "1 x thefrenchtototte",
      details: ["+  Finition argent", "+  Ornement obsidiennes"],
      price: "99,00 €",
    },
    {
      name: "1 x Pack Suçoteur Pro",
      details: [],
      price: "49,00 €",
    },
  ];

  return (
    <footer className="bg-[#2f171a] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-96 h-96 opacity-20">
        <img
          className="w-full h-full object-contain"
          alt="Background decoration"
          src="/union-1.svg"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - Brand */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-light mb-4">
                the french tototte<sup className="text-xl">®</sup>
              </h2>
              <div className="flex items-center space-x-4">
                <img src="/frame-4.svg" alt="Social links" className="h-6" />
              </div>
            </div>

            <div className="space-y-2 text-sm text-[#81696c]">
              <p>Copyright © 2024 TheFrenchTototte. Tous droits réservés</p>
              <p className="text-[#5d3f43]">— Utilisation des cookies — Mention légales.</p>
            </div>

            <div className="text-xs text-[#81696c] leading-relaxed">
              <p>Sur une idée originale d'Antoine Daniel, concept art par Tera Silver, 3D par Aurélien Thomas, logo par Baloprisonnier, 3D print par Lunath & Packaging par Illusion</p>
            </div>
          </div>

          {/* Right side - Cart */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl lg:text-3xl font-light mb-4">
                votre panier est prêt
              </h3>
              <p className="text-[#81696c]">Récapitulatif de votre commande</p>
            </div>

            {/* Cart items */}
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={index} className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="text-[#ebe0d8]">{item.name}</div>
                    {item.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="text-sm text-[#ebe0d8] ml-4">
                        {detail}
                      </div>
                    ))}
                  </div>
                  <div className="text-[#ebe0d8] font-medium">{item.price}</div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-4 border-t border-[#5d3f43]">
                <span className="text-[#ebe0d8]">Livraison</span>
                <span className="text-[#ebe0d8]">Offerte</span>
              </div>

              <div className="flex justify-between items-center font-semibold">
                <span className="text-[#ebe0d8]">Prix</span>
                <span className="text-[#ebe0d8]">148,00 €</span>
              </div>
            </div>

            {/* Pickup info */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#ebe0d8]">Retrait en magasin</span>
                <Select defaultValue="lille">
                  <SelectTrigger className="w-auto bg-transparent border-none text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lille">Tototte Store Lille</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-[#ebe0d8]">Commandez avant 17h</span>
                <div className="flex items-center space-x-2">
                  <span className="text-[#ebe0d8]">Livrer à <span className="text-white">59000</span></span>
                  <Store className="w-5 h-5 text-[#ebe0d8]" />
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button className="w-full bg-[#5d3f43] hover:bg-[#4a2f32] text-[#faf5f3] py-3 rounded-md transition-all duration-200 hover:scale-[1.02]">
              Ajouter au Panier
            </Button>

            {/* Legal text */}
            <div className="text-xs text-[#81696c] leading-relaxed">
              <p>
                The French Tototte est couverte par une garantie limitée contre
                les défauts de fabrication pour une période de 2 mois à compter
                de la date d'achat. Cette garantie ne couvre pas les
                dommages causés par une mauvaise utilisation, une négligence ou
                une modification non autorisée du produit. Dans les limites
                permises par la loi, <span className="font-light">thefrenchtototte</span> décline toute responsabilité pour les dommages directs,
                indirects, spéciaux, accidentels ou consécutifs découlant de
                l'utilisation ou de l\'incapacité d'utiliser <span className="font-light">thefrenchtototte</span>, même si <span className="font-light">thefrenchtototte</span> a été informée de la possibilité de tels dommages. En utilisant <span className="font-light">thefrenchtototte</span>, l\'utilisateur consent à la collecte et à l'utilisation
                de ses données conformément à la politique de confidentialité de <span className="font-light">thefrenchtototte</span>. Les informations collectées peuvent inclure, mais ne sont pas
                limitées à, des données d'utilisation, des informations de
                localisation et des données personnelles, telles que définies
                dans ladite politique de confidentialité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};