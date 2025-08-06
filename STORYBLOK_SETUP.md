# Storyblok Integration for The Smile Coffee

This guide explains how to set up Storyblok CMS to make The Smile Coffee application dynamic.

## Setup Instructions

### 1. Create Storyblok Space
1. Go to https://app.storyblok.com/#/me/spaces/new
2. Create a new space for "The Smile Coffee"
3. Note your API token (should be: 9RHTfzzdSXrbjrloBjxpfAtt)

### 2. Create Content Types in Storyblok

#### Page Content Type
Create a content type called "Page" with the following fields:
- **Body** (Bloks field) - for flexible content
- **Hero** (Bloks field) - for hero section
- **Menu Categories** (Bloks field) - for menu categories
- **Footer** (Bloks field) - for footer section

#### Hero Content Type
Create a content type called "Hero" with:
- **Logo** (Asset field) - for the main logo
- **Background Logo** (Asset field) - for background logo
- **Title** (Text field) - optional title
- **Subtitle** (Text field) - optional subtitle

#### Menu Category Content Type
Create a content type called "Menu Category" with:
- **Title** (Text field) - category name (e.g., "COFFEE", "COCKTAIL")
- **Image** (Asset field) - background image for category
- **Menu Items** (Bloks field) - for menu items in this category

#### Menu Item Content Type
Create a content type called "Menu Item" with:
- **Name** (Text field) - item name
- **Price** (Text field) - price (e.g., "5.50")
- **Description** (Text field) - optional description

#### Footer Content Type
Create a content type called "Footer" with:
- **Bon Appétit Image** (Asset field) - for the "bon appétit" image
- **Call Server Text** (Text field) - text for the call server button

### 3. Create Content in Storyblok

#### Home Page
1. Create a new story called "home"
2. Set the content type to "Page"
3. Add the following structure:
   - **Hero**: Add a Hero blok with your logo and branding
   - **Menu Categories**: Add multiple Menu Category bloks for each category:
     - COFFEE
     - COCKTAIL
     - PETIT DEJEUNER
     - MILKSHAKE
     - THE SMILE BOX
   - **Footer**: Add a Footer blok with the bon appétit image

#### Menu Categories Content
For each category, add menu items:
- **COFFEE**: Espresso, Cappuccino, Latte, etc.
- **COCKTAIL**: Mojito, Margarita, etc.
- **PETIT DEJEUNER**: Croissant, Pain au chocolat, etc.
- **MILKSHAKE**: Vanilla, Chocolate, Strawberry, etc.
- **THE SMILE BOX**: Special combo meals

### 4. Access the Dynamic Version

Once you've set up the content in Storyblok, you can access the dynamic version at:
- **Static version**: http://localhost:5100/
- **Dynamic version**: http://localhost:5100/dynamic

### 5. Content Management

You can now manage all content through Storyblok:
- Update menu items and prices
- Change images and branding
- Modify text content
- Add new categories or items
- Update the call-to-action text

### 6. Development

The application uses:
- **Storyblok React SDK** for CMS integration
- **React Query** for data fetching
- **Tailwind CSS** for styling
- **Nuxt UI** components for UI elements

### 7. Environment Variables

Make sure your Storyblok token is correctly set in:
- `client/src/lib/storyblok.ts`
- `client/src/components/storyblok/StoryblokProvider.tsx`

### 8. Testing

1. Start the development server: `npm run dev`
2. Visit http://localhost:5100/dynamic
3. Make changes in Storyblok and see them reflected in real-time

## Benefits of Storyblok Integration

- **Non-technical content management**: Marketing team can update content without code changes
- **Real-time updates**: Changes in Storyblok appear immediately on the website
- **Version control**: Storyblok provides content versioning
- **Multi-language support**: Easy to add multiple languages
- **Rich media management**: Built-in asset management
- **SEO optimization**: Meta tags and structured data management
- **A/B testing**: Built-in content testing capabilities

## Next Steps

1. Set up the content structure in Storyblok
2. Add more dynamic components as needed
3. Implement multi-language support if required
4. Add analytics and tracking
5. Set up staging and production environments 