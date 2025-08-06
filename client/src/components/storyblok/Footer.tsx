import React from 'react';
import { storyblokEditable } from '@storyblok/react';

interface FooterProps {
  blok: {
    Image?: {
      filename: string;
    };
    Text?: string;
  };
  onCallServer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ blok, onCallServer }) => {
  return (
    <div {...storyblokEditable(blok)}>
      {/* Bon appétit image */}
      <div className="flex justify-center px-6 pb-4">
        <img
          className="w-full max-w-md h-24 object-contain opacity-80"
          alt="Bon appétit"
          src={blok.Image?.filename || '/figmaAssets/bon-.svg'}
        />
      </div>

      {/* Call server button */}
      <div className="w-full">
        <button
          onClick={onCallServer}
          className="w-full h-20 bg-[#8B6F47] hover:bg-[#7A5C3A] text-white font-bold text-xl rounded-t-xl border-t-2 border-[#C4A574] transition-colors"
        >
          {blok.Text || 'Demander un serveur'}
        </button>
      </div>
    </div>
  );
}; 