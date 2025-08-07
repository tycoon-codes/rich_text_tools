# Next.js Boilerplate

A modern, production-ready Next.js boilerplate with TypeScript, Tailwind CSS, and ESLint.

## Features

- ⚡ **Next.js 14** - The React Framework for Production
- 🔷 **TypeScript** - Static type checking
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧹 **ESLint** - Code linting and formatting
- 📱 **Responsive Design** - Mobile-first approach
- 🌙 **Dark Mode Support** - Built-in dark mode styles

## Getting Started

### Prerequisites

Make sure you have Node.js 18+ installed on your machine.

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
├── app/                  # App Router directory (Next.js 13+)
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── public/              # Static assets
├── .eslintrc.json       # ESLint configuration
├── .gitignore          # Git ignore file
├── next.config.js      # Next.js configuration
├── package.json        # Package dependencies
├── postcss.config.js   # PostCSS configuration
├── README.md           # Project documentation
├── tailwind.config.ts  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Customization

### Styling

This project uses Tailwind CSS for styling. You can customize the design system by editing `tailwind.config.ts`.

### TypeScript

TypeScript configuration can be found in `tsconfig.json`. The project uses strict mode by default.

### ESLint

ESLint is configured with Next.js recommended rules. You can modify the configuration in `.eslintrc.json`.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Learn about Tailwind CSS
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - Learn about TypeScript
