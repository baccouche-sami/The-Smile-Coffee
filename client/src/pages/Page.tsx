import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export const Page = (): JSX.Element => {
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

  return (
    <main className="bg-white grid justify-items-center [align-items:start] w-screen min-h-screen h-full">
      <div className="bg-white overflow-hidden w-[412px] h-[917px]">
        <div className="relative w-[414px] h-[917px]">
          {/* Background */}
          <div className="absolute w-[412px] h-[917px] top-0 left-0 bg-[#1e1e1e]" />

          {/* Background logo */}
          <img
            className="absolute w-[412px] h-[917px] top-0 left-0"
            alt="Trans logo"
            src="/figmaAssets/trans-logo-.svg"
          />

          {/* Main logo */}
          <img
            className="absolute w-[132px] h-[166px] top-12 left-[140px]"
            alt="Logo"
            src="/figmaAssets/logo-.png"
          />

          {/* Divider */}
          <Separator className="absolute w-[412px] h-2.5 top-[237px] left-0 bg-[#8b5e3c]" />

          {/* Menu categories scroll area */}
          <ScrollArea className="absolute w-[365px] h-[604px] top-[247px] left-6">
            <div className="flex flex-col w-[365px] items-start gap-[23px] relative pt-[27px]">
              {menuCategories.map((category) => (
                <Card
                  key={category.id}
                  className="relative w-[365px] h-[120px] border-0 p-0"
                >
                  <CardContent className="p-0">
                    <div className="relative w-[366px] h-[121px] -top-px -left-px">
                      {/* Background image */}
                      <img
                        className="absolute w-[365px] h-[120px] top-px left-px"
                        alt={`${category.title} background`}
                        src={category.image}
                      />

                      {/* Overlay */}
                      <div
                        className={`absolute w-[365px] h-[120px] top-px left-px ${category.bgOpacity} rounded-[10px] border border-solid border-[#8b5e3c]`}
                      />

                      {/* Category title */}
                      <div className="absolute w-[365px] h-[120px] top-0 left-0 [-webkit-text-stroke:1px_#623717] [font-family:'Inter',Helvetica] font-bold text-white text-[44px] text-center tracking-[8.80px] leading-[normal] flex items-center justify-center">
                        {category.title}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Bon image */}
              <img
                className="relative self-stretch w-full h-44"
                alt="Bon"
                src="/figmaAssets/bon-.svg"
              />
            </div>
          </ScrollArea>

          {/* Request server button */}
          <Button className="absolute w-[414px] h-[66px] top-[851px] left-0 bg-[#8b5e3c] hover:bg-[#7a5134] rounded-[10px_10px_0px_0px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl">
            Demander un serveur
          </Button>

          {/* AR badge */}
          <Badge className="absolute w-[22px] h-[22px] top-[7px] left-[383px] bg-[#8b5e3c] hover:bg-[#8b5e3c] rounded-[5px] [font-family:'Inter',Helvetica] font-bold text-white text-[10px] flex items-center justify-center p-0">
            AR
          </Badge>
        </div>
      </div>
    </main>
  );
};
