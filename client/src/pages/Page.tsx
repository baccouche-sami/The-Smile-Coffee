import React, { useState } from "react";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export const Page = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');

  // Menu category data for mapping
  const menuCategories = [
    {
      id: 1,
      title: "COFFEE",
      image: "/figmaAssets/mask-group.png",
      bgOpacity: "bg-[#000000d9]",
    },
    {
      id: 2,
      title: "COCKTAIL",
      image: "/figmaAssets/mask-group-1.png",
      bgOpacity: "bg-[#000000cc]",
    },
    {
      id: 3,
      title: "PETIT DEJEUNER",
      image: "/figmaAssets/mask-group-2.png",
      bgOpacity: "bg-[#000000e6]",
    },
    {
      id: 4,
      title: "MILKSHAKE",
      image: "/figmaAssets/mask-group-3.png",
      bgOpacity: "bg-[#000000cc]",
    },
    {
      id: 5,
      title: "THE SMILE BOX",
      image: "/figmaAssets/mask-group-4.png",
      bgOpacity: "bg-[#000000d9]",
    },
  ];

  const handleCategoryClick = (category: string) => {
    setLocation(`/menu/${encodeURIComponent(category)}`);
  };

  return (
    <main className="bg-[#1e1e1e] min-h-screen w-full relative overflow-hidden">
      {/* Background logo - responsive */}
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-20"
        alt="Trans logo"
        src="/figmaAssets/trans-logo-.svg"
      />

      {/* Main container - responsive layout */}
      <div className="relative z-10 flex flex-col items-center min-h-screen">
        {/* Header section */}
        <header className="w-full flex justify-between items-start p-4 lg:p-8">
          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="bg-[#8b5e3c] text-white border-[#8b5e3c] hover:bg-[#7a5134]"
          >
            {language === 'fr' ? 'EN' : 'FR'}
          </Button>

          {/* AR badge */}
          <div className="ml-auto">
            <Badge className="bg-[#8b5e3c] hover:bg-[#8b5e3c] rounded-[5px] font-bold text-white text-xs px-2 py-1">
              AR
            </Badge>
          </div>
        </header>

        {/* Main logo - responsive sizing */}
        <div className="flex justify-center mt-4 lg:mt-8">
          <img
            className="w-24 h-30 sm:w-32 sm:h-40 lg:w-40 lg:h-48"
            alt="Logo"
            src="/figmaAssets/logo-.png"
          />
        </div>

        {/* Divider - responsive width */}
        <Separator className="w-full max-w-md lg:max-w-2xl h-2.5 mt-6 lg:mt-8 bg-[#8b5e3c]" />

        {/* Menu categories - responsive grid */}
        <div className="flex-1 w-full max-w-md lg:max-w-6xl px-4 lg:px-8 mt-6 lg:mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {menuCategories.map((category) => (
              <Card
                key={category.id}
                className="relative h-32 lg:h-40 border-0 p-0 cursor-pointer hover:scale-105 transition-transform duration-300"
                onClick={() => handleCategoryClick(category.title)}
              >
                <CardContent className="p-0 h-full">
                  <div className="relative w-full h-full">
                    {/* Background image */}
                    <img
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      alt={`${category.title} background`}
                      src={category.image}
                    />

                    {/* Overlay */}
                    <div
                      className={`absolute inset-0 ${category.bgOpacity} rounded-lg border border-solid border-[#8b5e3c]`}
                    />

                    {/* Category title */}
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl lg:text-2xl xl:text-3xl text-center tracking-wider [-webkit-text-stroke:1px_#623717] font-inter">
                      {category.title}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bon image - responsive positioning */}
          <div className="flex justify-center mt-8 lg:mt-12">
            <img
              className="w-full max-w-md lg:max-w-lg h-32 lg:h-40 object-contain"
              alt="Bon"
              src="/figmaAssets/bon-.svg"
            />
          </div>
        </div>

        {/* Request server button - responsive sizing and positioning */}
        <div className="w-full mt-auto">
          <Button 
            onClick={() => setLocation('/server-request')}
            className="w-full h-16 lg:h-20 bg-[#8b5e3c] hover:bg-[#7a5134] rounded-t-lg lg:rounded-t-xl font-bold text-white text-lg lg:text-xl xl:text-2xl font-inter"
          >
            Demander un serveur
          </Button>
        </div>
      </div>
    </main>
  );
};
