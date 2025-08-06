import React from 'react';
import { storyblokEditable } from '@storyblok/react';

interface HeroProps {
  blok: {
    Logo: {
      filename: string;
    };
    BackgroundLogo?: {
      filename: string;
    };
    Title?: string;
    Subtitle?: string;
  };
}

export const Hero: React.FC<HeroProps> = ({ blok }) => {
  return (
    <div {...storyblokEditable(blok)} className="flex flex-col items-center pt-8 pb-6">
      <img
        className="w-32 h-40 mb-4"
        alt="The Smile Coffee Logo"
        src={blok.Logo?.filename || '/figmaAssets/logo-.png'}
      />
      {blok.Title && (
        <h1 className="text-white text-2xl font-bold mb-2 text-center">
          {blok.Title}
        </h1>
      )}
      {blok.Subtitle && (
        <p className="text-gray-300 text-center mb-4">
          {blok.Subtitle}
        </p>
      )}
      <div className="w-full h-2 bg-gradient-to-r from-transparent via-[#8B6F47] to-transparent"></div>
    </div>
  );
}; 