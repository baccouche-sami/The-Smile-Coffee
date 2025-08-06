# Full-Stack JavaScript Application

## Project Overview
A modern full-stack JavaScript application successfully migrated from Figma to Replit environment. Built with React frontend, Express backend, and includes comprehensive UI components and authentication structure.

## Project Architecture
- **Frontend**: React 18 with Vite, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Database**: Drizzle ORM with PostgreSQL schema (currently using in-memory storage)
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state
- **UI Framework**: Radix UI components with Tailwind CSS
- **Authentication**: Passport.js with local strategy prepared

## Key Features
- Modern responsive UI with dark mode support
- Component library with shadcn/ui
- Form handling with React Hook Form and Zod validation
- Real-time features with WebSocket support
- Comprehensive development tooling

## Project Structure
```
├── client/src/           # React frontend
│   ├── components/ui/    # shadcn/ui components
│   ├── pages/           # Application pages
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities and query client
├── server/              # Express backend
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes
│   ├── storage.ts       # Data storage interface
│   └── vite.ts          # Vite development setup
├── shared/              # Shared types and schemas
│   └── schema.ts        # Database schemas and types
└── package.json         # Dependencies and scripts
```

## Migration Status
✅ **Migrated from Figma to Replit** (January 6, 2025)
- Project structure established
- All dependencies installed
- Development server running on port 5000
- Client/server separation implemented
- Security best practices applied

## Security Features
- Client/server separation enforced
- Express middleware for security
- Type-safe API with Zod validation
- Session management prepared
- Input sanitization

## Development Workflow
- Run `npm run dev` to start development server
- Frontend served via Vite with HMR
- Backend API routes prefixed with `/api`
- TypeScript compilation and type checking
- Database migrations with Drizzle Kit

## User Preferences
- Prefers responsive desktop version over mobile-only design
- Wants all functionality maintained in desktop adaptation
- Prefers single-page application flow instead of multiple pages
- Wants menu items displayed on same page when category is clicked
- Simple ordering flow: select items → choose table → call server
- Wants very simple, minimalist design with clean vertical lists
- Prefers dark background with brown/beige accents (#8B6F47)
- Simple product listing: just name and price in DT currency
- Wants all categories displayed with accordion functionality
- Click on category to show/hide product list
- Clean toggle interface with +/- indicators

## Recent Changes
- **January 6, 2025**: Successfully migrated project from Figma to Replit environment
- Established full-stack architecture with security best practices
- All core dependencies installed and configured
- Development server running successfully
- **January 6, 2025**: Converted mobile-only design to responsive desktop layout
- Implemented responsive grid system for menu categories
- Added hover effects and improved desktop user experience
- Maintained all original functionality while optimizing for larger screens
- **January 6, 2025**: Simplified to single-page application flow
- Menu items display inline when category is selected
- Integrated shopping cart with table selection
- Streamlined server call functionality with table number selection
- Added multilingual support (French/English toggle)
- **January 6, 2025**: Implemented accordion-style interface
- Categories expand/collapse on click with +/- indicators
- Single-page view with all categories accessible
- **January 6, 2025**: Applied authentic Figma design
- Integrated real background images and logo assets
- Applied authentic brown/beige color scheme (#8B6F47, #C4A574)
- Added proper typography with Inter font family
- Enhanced visual hierarchy with gradients and shadows

## Next Steps
- Ready for feature development
- Database can be configured for production use
- Authentication system ready for implementation
- UI components available for building interfaces