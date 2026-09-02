# Source Folder Overview

This project is a Next.js application for a travel and accommodation platform. The `src` folder contains the app logic, page routes, shared UI components, API configuration, and type definitions used across the frontend.

## 1. `app/`
The `app` folder is the main App Router structure used by Next.js. It controls the route-based pages and global app shell.

### Included areas
- `app/layout.tsx`  
  Defines the root layout, fonts, global styles, React Query provider, theme provider, and the global toast system.

- `app/globals.css`  
  The global stylesheet for base styling, resets, shared classes, and app-wide visual design.

- `app/not-found.tsx`  
  Displays the custom 404 page when a route is missing.

- `app/api/auth/[...nextauth]/route.ts`  
  Sets up NextAuth authentication, including Google and credentials providers, session handling, and JWT/session callbacks.

- Route groups such as `(landing-page)`, `(main)`, `(onboarding)`, `accommodation`, and `notifications`  
  Organize the application into pages for marketing content, authenticated app areas, sign-up flows, booking flows, and message screens.

This folder is the entry point for the frontend experience and route structure.

## 2. `config/`
The `config` folder stores service and setup configuration for the frontend.

### Files
- `config/client.ts`  
  A central Axios client instance that attaches tokens to requests, handles cookies, and intercepts auth-related errors.

- `config/axios-server.ts`  
  A server-side Axios helper used for secure API requests from the server environment.

- `config/query-client.ts`  
  Configures the React Query client used throughout the app.

- `config/map.ts`  
  Contains map-related configuration, likely for Leaflet or Mapbox integration.

This folder keeps API and infrastructure configuration separate from business logic.

## 3. `data/`
The `data` folder contains mock or static data used by the app.

### Files
- `data/mocks/`  
  Stores mock booking, homepage, and deal data used for UI development or fallback content.

This is useful for prototyping, testing UI states, or providing sample content before real API data is available.

## 4. `hooks/`
The `hooks` folder contains reusable React hooks.

### Files
- `hooks/use-mobile.ts`  
  Detects whether the device is mobile-sized, commonly used for responsive UI behavior.

This folder is where browser- or UI-specific logic is abstracted for reuse.

## 5. `lib/`
The `lib` folder contains shared utilities, third-party setup code, and app-level helpers.

### Files
- `lib/providers.tsx`  
  Wraps the app in `SessionProvider` from NextAuth so session data is available throughout the app.

- `lib/react-query-client.tsx`  
  Creates and provides the React Query client for async data fetching and caching.

- `lib/auth-tokens.ts`  
  Handles access token and refresh token storage in browser storage and cache.

- `lib/utils.ts`  
  General utility functions, often used for class name composition and small helper logic.

- `lib/format.ts`  
  Formatting helpers for dates, text, currency, or similar display logic.

- `lib/proxy.tsx`  
  Likely handles proxy-related logic or API forwarding behavior.

- `lib/schemas/`  
  Stores validation schemas, especially for auth and form data.

This layer acts as the shared logic foundation of the application.

## 6. `services/`
The `services` folder contains API service modules and request logic.

### Files
- `services/HomepageService.ts`  
  Contains homepage-related API calls such as creating locations and searching homepage data.

- `services/AuthenticateService.ts`  
  Handles authentication-related requests and login/session logic.

- `services/ProfileService.ts`  
  Supports profile-related APIs such as reading or updating user data.

- `services/MapService.ts`  
  Provides map-related requests, likely for location or hotel search integration.

- `services/types.d.ts`  
  Declares API request/response types used by the service layer.

This folder separates backend communication from UI components and keeps API logic organized.

## 7. `types/`
The `types` folder contains TypeScript models and shared interfaces for the app.

### Included files
- `types/auth.ts`  
  Authentication objects and user session types.

- `types/accommodation.ts`  
  Data models for accommodation listings, bookings, or lodging entities.

- `types/home.ts`  
  Homepage response and query types.

- `types/profile.ts`  
  Profile-related model definitions.

- `types/forms.ts`, `types/filter.ts`, `types/ui.ts`, `types/maps.ts`  
  Shared interfaces for forms, filters, UI state, and map-related data.

- `types/constants.ts`  
  Central static constants and enums used across the application.

- `types/index.ts`  
  Likely exports the shared types for easier imports.

This folder gives the project strong typing and structure across the frontend.

## 8. Summary
The `src` folder is organized around the standard Next.js app structure and a clean separation of concerns:

- `app/` → routes and app shell
- `config/` → HTTP and client configuration
- `data/` → mock/static app data
- `hooks/` → reusable hooks
- `lib/` → shared utility and provider logic
- `services/` → API and backend communication
- `types/` → TypeScript models and contracts

Together, these folders form the frontend architecture for a travel booking and user-management application.