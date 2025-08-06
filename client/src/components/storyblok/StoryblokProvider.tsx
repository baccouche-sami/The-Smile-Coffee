import React, { Suspense } from 'react';
import { storyblokInit, apiPlugin } from '@storyblok/react';
import { Page } from './Page';
import { MenuCategory } from './MenuCategory';
import { Hero } from './Hero';
import { Footer } from './Footer';
import { ServerAlert } from './ServerAlert';

// Initialize Storyblok
storyblokInit({
  accessToken: '9RHTfzzdSXrbjrloBjxpfAtt',
  use: [apiPlugin],
  components: {
    // Register your components here - using direct imports instead of lazy loading
    page: Page,
    menuCategories: MenuCategory,
    hero: Hero,
    footer: Footer,
    serverAlert: ServerAlert,
  },
});

interface StoryblokProviderProps {
  children: React.ReactNode;
}

export const StoryblokProvider: React.FC<StoryblokProviderProps> = ({ children }) => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><div className="text-white text-xl">Chargement...</div></div>}>
      {children}
    </Suspense>
  );
}; 