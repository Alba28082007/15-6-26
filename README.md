# Nexo Humano

Marketing website for **Nexo Humano**, a company specializing in personalized training workshops and programs for Human Resources departments.

## Key Technologies

- [TanStack Start](https://tanstack.com/start) — full-stack React framework with file-based routing
- [React 19](https://react.dev/) — UI library
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Netlify](https://netlify.com/) — hosting and deployment

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  routes/
    __root.tsx   # Root layout with <head> meta, fonts, global styles
    index.tsx    # Main landing page (all sections)
  styles.css     # Global CSS, animations, custom utilities
  router.tsx     # TanStack Router configuration
public/
  logo.png       # Site logo
  favicon.ico    # Browser icon
  placeholder.png
```
