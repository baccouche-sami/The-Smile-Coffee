import React from 'react';
import { storyblokEditable } from '@storyblok/react';
import { StoryblokComponent } from '@storyblok/react';

interface PageProps {
  blok: {
    body: any[];
  };
  expandedCategories?: Set<string>;
  onToggleCategory?: (category: string) => void;
  onAddToCart?: (item: any) => void;
  onCallServer?: () => void;
}

export const Page: React.FC<PageProps> = ({ 
  blok, 
  expandedCategories = new Set(),
  onToggleCategory = () => {},
  onAddToCart = () => {},
  onCallServer = () => {}
}) => {
  return (
    <div {...storyblokEditable(blok)} className="flex flex-col min-h-screen">
      {/* Render body content */}
      {blok.body?.map((contentBlok: any, index: number) => {
        // Pass additional props based on component type
        const additionalProps: any = {};
        
        if (contentBlok.component === 'menuCategories') {
          additionalProps.isExpanded = expandedCategories.has(contentBlok.Title);
          additionalProps.onToggle = () => onToggleCategory(contentBlok.Title);
          additionalProps.onAddToCart = onAddToCart;
        } else if (contentBlok.component === 'footer') {
          additionalProps.onCallServer = onCallServer;
        }
        
        return (
          <StoryblokComponent 
            key={contentBlok._uid || index} 
            blok={contentBlok}
            {...additionalProps}
          />
        );
      })}
    </div>
  );
}; 