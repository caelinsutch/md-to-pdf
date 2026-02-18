# md-to-pdf

A real-time markdown editor with live preview and PDF export. Built with React, TypeScript, and Vite.

## Features

- **Live preview** — see rendered markdown as you type
- **PDF export** — download your document as a multi-page PDF with proper pagination
- **Syntax highlighting** — code blocks with language-specific highlighting
- **Dark mode** — toggle between light and dark themes
- **Full markdown support** — headings, tables, code blocks, blockquotes, lists, links, and more

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Streamdown](https://github.com/nicholasgriffintn/streamdown) for markdown rendering
- [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) for PDF generation
- [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) for components
