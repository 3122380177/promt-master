# Web App (Next.js)

Frontend application built with Next.js 15, Tailwind CSS, and Shadcn/UI.

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update the values:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME="Your App Name"
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    ← App Router pages
├── components/             ← React components
│   ├── ui/                 ← Shadcn/UI primitives
│   ├── common/             ← Shared components
│   └── layout/             ← Layout components
├── features/               ← Feature modules
├── lib/                    ← Utilities
├── stores/                 ← Zustand stores
├── types/                  ← TypeScript types
└── styles/                 ← Global styles
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 📚 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn/UI
- **State Management:** Zustand + TanStack Query
- **Forms:** React Hook Form + Zod
- **TypeScript:** Full type safety

## 🎨 Adding UI Components

Install Shadcn/UI components:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/UI Documentation](https://ui.shadcn.com)
