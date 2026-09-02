# Roots 'n' Routes

Roots 'n' Routes is your go-to app for discovering and booking amazing travel experiences across Africa. We solve the headache of complicated travel planning by bringing unique accommodations, local activities, and flight options all into one easy-to-use platform. It's all about making your African journey simple, authentic, and truly unforgettable.

## Installation

Getting Roots 'n' Routes running on your local machine is pretty straightforward. Just follow these steps:

### Clone the Repository

First up, you'll want to grab the project files from GitHub:

```bash
git clone https://github.com/rootsnroutes/Frontend.git
cd Frontend
```

### Install Dependencies

Once you're in the project folder, install all the necessary packages using your preferred package manager:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Environment Variables

You'll need a `.env.local` file in the root of your project. This file holds important settings, especially for handling user authentication and connecting to our backend services.

```env
NEXTAUTH_SECRET="YOUR_LONG_RANDOM_SECRET"
NEXTAUTH_URL="http://localhost:3001"
GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID"
GOOGLE_CLIENT_SECRET="YOUR_GOOGLE_CLIENT_SECRET"
NEXT_PUBLIC_API_BASE_URL="http://localhost:8000"
```

*   `NEXTAUTH_SECRET`: This is a long, random string that NextAuth.js uses to sign its JSON Web Tokens (JWTs). You can generate one with a command like `openssl rand -base64 32`.
*   `NEXTAUTH_URL`: The full URL where your Next.js application is running. For local development, this will typically be `http://localhost:3001`.
*   `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: These are your credentials for Google OAuth, which you'll get from the Google Cloud Console.
*   `NEXT_PUBLIC_API_BASE_URL`: This is the address for the external backend API that Roots 'n' Routes talks to. It's set to `http://localhost:8000` for local setups.

### Run the Development Server

With everything set up, you can fire up the development server:

```bash
npm run dev -p 3001
# or
yarn dev -p 3001
# or
pnpm dev -p 3001
# or
bun dev -p 3001
```

Open your browser to [http://localhost:3001](http://localhost:3001) and you should see the application running!

## Usage

Roots 'n' Routes is designed to make exploring and booking travel simple and fun. Here's a quick rundown of what you can do:

### Landing Page Experience

When you first land on the app, you'll see a dynamic intro page with rotating images and a marquee text animation. This sets the stage for what's to come. Just click the "Explore Now" button to smoothly transition into the main homepage.

### Discovering Destinations

Once you're past the landing, you can dive into different sections like "Bundles made for explorers" or "Stay where the stories live." You can search for specific destinations, use filters for dates and the number of travelers, and check out detailed city pages with local attractions.

### User Authentication

We support a few ways to log in or sign up, including a traditional email and password flow with verification steps, and a super convenient Google OAuth option. This keeps your travel planning secure and personalized.

### Managing Your Profile

Users get their own profile dashboard where they can easily manage their details:

*   **Personal Information**: Update things like your date of birth, country, nationality, gender, languages, and even if you own pets.
*   **Payment Methods**: Add new cards, view your saved bank accounts, and manage your payment preferences.
*   **Reservations & Trips**: Keep tabs on all your upcoming and past bookings.
*   **Referrals & Rewards**: Check out your referral codes and see what rewards you've earned.
*   **Security & Privacy**: Adjust important settings like two-factor authentication.
*   **Settings & Preferences**: Customize the app's look and feel, like switching between light and dark mode, changing the language, or updating your preferred currency.
*   **Help & Feedback**: Access FAQs or reach out to support if you need a hand.

### Booking Accommodations

Browse a wide variety of places to stay, from cozy bungalows to bustling resorts. You can filter listings, view all the details, and go through a clear, multi-step booking process. This includes reviewing prices, choosing how you want to pay, entering traveler information, and even making special requests to your host.

## Features

Roots 'n' Routes comes loaded with features to make your travel planning experience smooth and enjoyable:

*   **Interactive Landing Page**: A visually rich intro with dynamic image carousels and slick transitions, thanks to Framer Motion and GSAP.
*   **Comprehensive Authentication**: Secure user registration, login, and password recovery, supporting both email/password workflows and Google OAuth.
*   **Personalized User Profile**: A full dashboard for users to manage personal info, payment methods, reservations, security settings, and app preferences.
*   **Dynamic Destination Search**: Find cities and attractions with advanced filtering to pinpoint exactly what you're looking for.
*   **Accommodation Listings & Booking**: Explore various accommodation types, view detailed info, and complete bookings through a multi-step payment flow.
*   **Real-time Notifications**: A built-in messaging system for easy communication with vendors or the Roots 'n' Routes team.
*   **Responsive Design**: The app looks great and works flawlessly across all your devices, big or small.
*   **Theme Toggle**: Easily switch between light and dark modes to match your preference.

### User Authentication Flow

This is how new users create an account or how existing users securely sign in. We support both email-based authentication with verification and Google OAuth.

```mermaid
sequenceDiagram
    actor User
    participant App as "Roots 'n' Routes App"
    participant NextAuth as "Next.js API (NextAuth)"
    participant BackendAPI as "External Backend API"
    participant GoogleOAuth as "Google OAuth Provider"

    User->>App: Clicks "Sign Up" or "Sign In"
    App->>NextAuth: Displays Auth Forms
    alt Email/Password Flow
        User->>App: Enters Email (Sign Up)
        App->>BackendAPI: Request Signup (email)
        BackendAPI-->>App: Confirmation
        App->>User: "Check your email for verification link"
        User->>User: Clicks verification link in email
        App->>BackendAPI: Verify Signup (email, token)
        BackendAPI-->>App: Success
        App->>App: Displays "Complete Signup" form
        User->>App: Enters First Name, Last Name, Gender, Password, Confirm Password
        App->>BackendAPI: Complete Signup (profile data)
        BackendAPI-->>App: User created, returns user data
        App->>NextAuth: Establishes session
        NextAuth->>App: Session established
    else Google OAuth Flow
        User->>App: Clicks "Sign in with Google"
        App->>GoogleOAuth: Initiates Google OAuth flow
        GoogleOAuth-->>User: Redirects for consent
        User->>GoogleOAuth: Grants consent
        GoogleOAuth-->>NextAuth: Callback with token
        NextAuth->>App: Establishes session
    end
    App->>User: Redirects to Homepage (Authenticated)
```

### Accommodation Payment Flow

This shows how a user confirms and pays for an accommodation booking, covering everything from reviewing details to selecting a payment method and completing the transaction.

```mermaid
sequenceDiagram
    actor User
    participant App as "Roots 'n' Routes App"
    participant BackendAPI as "External Backend API"
    participant PaymentGateway as "Payment Gateway"

    User->>App: Views Accommodation Details
    User->>App: Proceeds to "Confirm your booking" page
    App->>User: Displays Booking Details (dates, guests, price breakdown)
    User->>App: Selects Payment Option ("Pay now" or "Reserve now")
    App->>User: Displays available Payment Methods (Card, Wallet, Third Party)
    alt New Card Payment
        User->>App: Selects "Add New Card"
        User->>App: Enters Card Details (Name, Number, Expiry, CVV) & Billing Address
        App->>BackendAPI: Sends booking & card details
        BackendAPI->>PaymentGateway: Initiates payment with card details
        PaymentGateway-->>BackendAPI: Payment result (success/failure)
        BackendAPI-->>App: Booking confirmation/error
    else Saved Card Payment
        User->>App: Selects a "Saved Card"
        App->>BackendAPI: Sends booking & saved card ID
        BackendAPI->>PaymentGateway: Initiates payment with saved card
        PaymentGateway-->>BackendAPI: Payment result (success/failure)
        BackendAPI-->>App: Booking confirmation/error
    else Other Payment Method (e.g., Wallet, Third Party)
        User->>App: Selects "Wallet" or "Third Party"
        App->>User: Displays "Coming soon" message
    end
    App->>User: Clicks "Confirm and Pay"
    App->>User: Displays Payment Result Page (Success or Error)
```

## System Architecture / Design

Roots 'n' Routes is a client-side rendered (CSR) application built with Next.js. It acts as the main frontend, talking to an external backend API for most operations and using NextAuth.js to handle all authentication.

```mermaid
flowchart LR
    User["User (Web Browser)"]
    NextJSApp["Next.js App (Frontend)"]
    NextAuthAPI["Next.js API Routes (NextAuth.js)"]
    ExternalBackendAPI["External Backend API"]
    Database[("Database")]
    GoogleOAuth["Google OAuth Provider"]

    User -- Renders UI --> NextJSApp
    NextJSApp -- "Fetches Data" --> ExternalBackendAPI
    NextJSApp -- "Authenticates" --> NextAuthAPI
    NextAuthAPI -- "Credentials / OAuth Flow" --> ExternalBackendAPI
    NextAuthAPI -- "OAuth Redirect" --> GoogleOAuth
    GoogleOAuth -- "Callback / Token" --> NextAuthAPI
    ExternalBackendAPI -- "Reads/Writes" --> Database
    NextAuthAPI -- "Stores Session (JWT)" --> User

    style User fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#fff
    style NextJSApp fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#fff
    style NextAuthAPI fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
    style ExternalBackendAPI fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#fff
    style Database fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff
    style GoogleOAuth fill:#451a03,stroke:#f59e0b,stroke-width:2px,color:#fff
```

## Technologies Used

This project uses a modern and comprehensive technology stack to deliver a great user experience:

| Category        | Technology                                                                                                  |
| :-------------- | :---------------------------------------------------------------------------------------------------------- |
| **Framework**   | [Next.js](https://nextjs.org/)                                                                              |
| **Language**    | [TypeScript](https://www.typescriptlang.org/)                                                               |
| **UI Library**  | [React](https://react.dev/)                                                                                 |
| **Styling**     | [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)                              |
| **Animation**   | [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/)                                  |
| **Auth**        | [NextAuth.js](https://next-auth.js.org/), [Google OAuth](https://developers.google.com/identity/protocols/oauth2) |
| **State Mgt.**  | [Zustand](https://zustand-zustand.netlify.app/), [React Query (TanStack Query)](https://tanstack.com/query/latest) |
| **Forms**       | [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)                                   |
| **Mapping**     | [React-Leaflet](https://react-leaflet.js.org/), [Leaflet](https://leafletjs.com/), [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/api/) |
| **Carousel**    | [Swiper](https://swiperjs.com/), [Embla Carousel React](https://www.embla-carousel.com/react/)              |
| **Utilities**   | [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge), [date-fns](https://date-fns.org/), [lucide-react](https://lucide.dev/icons/), [react-icons](https://react-icons.github.io/react-icons/) |
| **Deployment**  | [Docker](https://www.docker.com/), [Nginx](https://nginx.org/), [Tini](https://github.com/krallin/tini), [envsubst](https://linux.die.net/man/1/envsubst) |
| **Linting**     | [ESLint](https://eslint.org/)                                                                               |

## API Documentation

This project acts primarily as a frontend application. It interacts with an **external backend API** for most data operations, with services defined in the `src/services` directory. The only API endpoints exposed directly by this Next.js project are through NextAuth.js for handling secure authentication flows.

### GET/POST /api/auth/[...nextauth]

**Description**: This is the core endpoint for NextAuth.js, which manages all authentication-related actions. It handles initiating OAuth flows, processing callbacks from identity providers, and maintaining user sessions securely.

**Providers Configured**:
*   **Credentials Provider**: This allows users to sign in using their email and password. The actual validation and user management for this flow are handled by the external backend API. After successful validation by the backend, NextAuth.js creates a local session.
*   **Google Provider**: This enables users to sign in using their Google accounts. The application directs users to Google for authentication, and Google then redirects back to NextAuth.js with the necessary user data to establish a session.

**Authentication Requirements**:
NextAuth.js manages user sessions using JSON Web Tokens (JWTs), which are stored in secure HttpOnly cookies. For credential-based logins, the external backend API performs the actual password verification.

**Environment Variables**:
*   `NEXTAUTH_SECRET`: A string used to sign NextAuth.js's JWTs, ensuring session integrity.
*   `NEXTAUTH_URL`: The base URL of the Next.js application, used by NextAuth.js for callbacks and redirects.
*   `GOOGLE_CLIENT_ID`: Your client ID for integrating with Google OAuth.
*   `GOOGLE_CLIENT_SECRET`: Your client secret for integrating with Google OAuth.

## Contributing

We wholeheartedly welcome contributions to Roots 'n' Routes! If you're interested in helping out, please take a look at these guidelines:

1.  **Fork the repository**: Start by creating your own copy of the project on GitHub.
2.  **Create a new branch**: Always branch off from `main` for your new features or bug fixes. Give your branch a descriptive name, like `feature/add-payment-flow` or `fix/login-issue`.
3.  **Make your changes**: Implement your updates, making sure they align with the project's existing coding standards.
4.  **Test thoroughly**: Double-check that your changes work as expected and don't introduce any new problems.
5.  **Commit your changes**: Write clear, concise, and helpful commit messages.
6.  **Push to your fork**: Upload your changes to your GitHub fork.
7.  **Open a Pull Request**: Submit a pull request to the `main` branch of the original repository. Please provide a detailed description of what you've changed and why.

## License

This project is licensed under the MIT License. You can find the full license text in the repository: [LICENSE](https://github.com/rootsnroutes/Frontend/blob/main/LICENSE)
