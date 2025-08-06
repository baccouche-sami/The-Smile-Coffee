import React from 'react';
import { storyblokEditable } from '@storyblok/react';

interface MenuCategoryProps {
  blok: {
    Title: string;
    Image: {
      filename: string;
    };
    bgOpacity?: {
      filename: string;
    };
    MenuItems: Array<{
      Name: string;
      Price: string;
      Description?: string;
      _uid: string;
    }>;
  };
  isExpanded: boolean;
  onToggle: () => void;
  onAddToCart: (item: any) => void;
}

export const MenuCategory: React.FC<MenuCategoryProps> = ({ 
  blok, 
  isExpanded, 
  onToggle, 
  onAddToCart 
}) => {
  return (
    <div {...storyblokEditable(blok)}>
      {/* Category header with background image */}
      <div 
        onClick={onToggle}
        className="relative h-20 cursor-pointer overflow-hidden rounded-lg border border-[#8B6F47] mb-2"
      >
        {/* Background image */}
        <img
          className="absolute inset-0 w-full h-full object-cover"
          alt={`${blok.Title} background`}
          src={blok.Image?.filename || '/figmaAssets/mask-group.png'}
        />
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
        
        {/* Title content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-white text-2xl font-bold tracking-wider text-center">
            {blok.Title}
          </h2>
        </div>
      </div>

      {/* Menu items list */}
      {isExpanded && (
        <div className="bg-black/80 rounded-lg p-4 mb-4 border border-[#8B6F47]/30 animate-in slide-in-from-top-2 duration-300">
          <div className="space-y-1">
            {blok.MenuItems?.map((item: any, index: number) => (
              <div
                key={index}
                onClick={() => onAddToCart({
                  id: item._uid || `${blok.Title}-${index}`,
                  name: item.Name,
                  price: item.Price,
                  category: blok.Title,
                  description: item.Description
                })}
                className="flex justify-between items-center py-3 px-2 border-b border-gray-700 cursor-pointer hover:bg-[#8B6F47]/10 rounded transition-colors"
              >
                <div className="flex-1">
                  <span className="text-white text-lg">{item.Name}</span>
                  {item.Description && (
                    <p className="text-gray-400 text-sm mt-1">{item.Description}</p>
                  )}
                </div>
                <span className="text-white text-lg font-bold">{item.Price}DT</span>
              </div>
            ))}
            {(!blok.MenuItems || blok.MenuItems.length === 0) && (
              <div className="text-gray-500 text-center py-4 italic">
                Aucun produit disponible
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}; 