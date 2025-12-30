# VeriShift: Secure Shift & Identity Verification

VeriShift is a modern, secure, and seamless identity verification platform designed for the modern workforce. It provides role-based access for workers, supervisors, and police, enabling features like shift management, real-time location tracking, and AI-powered risk assessment.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI**: [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/), [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI**: [Google AI & Genkit](https://firebase.google.com/docs/genkit)
- **Mapping**: [Leaflet](https://leafletjs.com/) & [React Leaflet](https://react-leaflet.js.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Linting/Formatting**: ESLint (Next.js default)

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── src
│   ├── app         # Main application routes and pages
│   │   ├── (roles) # Route groups for worker, supervisor, police
│   │   ├── api     # API routes (if any)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components  # Reusable React components
│   │   ├── ui      # ShadCN UI components
│   │   └── ...
│   ├── lib         # Shared libraries, utilities, and data
│   ├── ai          # Genkit flows and AI logic
│   └── styles      # Global styles
├── public          # Static assets
└── ...
```

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.0 or later recommended)
- [npm](https://www.npmjs.com/) or another package manager like [yarn](https://yarnpkg.com/) or [pnpm](https://pnpm.io/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-repo/verishift.git
    cd verishift
    ```

2.  **Install dependencies:**

    Using npm:
    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the application on [http://localhost:9002](http://localhost:9002). You can view the application by opening this URL in your web browser.

### AI Development

The application uses Genkit for its AI features. To run the Genkit development server for testing and debugging flows:

```bash
npm run genkit:dev
```

This will start the Genkit development UI, typically on [http://localhost:4000](http://localhost:4000).

## Key Features

- **Role-Based Dashboards**: Separate, tailored experiences for workers, supervisors, and police.
- **Shift Management**: Workers can start shifts, which supervisors must approve via face verification.
- **Live Worker Map**: Police can view all on-shift workers on a live map, with their locations and AI-assessed risk levels.
- **AI-Powered Verification & Risk Assessment**:
  - Supervisor face verification to approve shifts securely.
  - Real-time risk assessment of on-shift workers for police.
- **Public Verification**: A public-facing page to verify a worker's identity via a unique URL (simulating a QR code scan).
