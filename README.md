# Dark Mode To-Do App: Learning Journey

Building this project was a practical exercise in mastering modern React patterns and the latest web styling technologies. Here's a breakdown of the key concepts solidified during development:

## 1. Advanced State Management & Effects

- **`useState` w/ Initializers**: Learned how to pass a function to `useState` (lazy initialization) to read from `localStorage` only once on mount, preventing performance bottlenecks.
- **`useEffect` for Side Effects**: Used effects to sync state changes (like theme and list updates) to `localStorage` and the DOM (`document.documentElement`), bridging React state with the browser environment.

## 2. Custom Hooks for Logic Separation

- **Separation of Concerns**: Extracted logic into `useTheme` and `useTodos`. This kept the UI components (`App.tsx`, `ThemeToggle.tsx`) clean and focused purely on presentation.
- **Reusability**: By isolating the theme logic, I built a portable hook that could easily be dropped into any other project to add dark mode instantly.

## 3. Tailwind CSS v4 & Theming

- **Modern Configuration**: Explored Tailwind v4's new zero-config setup using just CSS imports.
- **Custom Variants**: Learned how to manually override Tailwind's default dark mode behavior using `@variant dark (&:where(.dark, .dark *));`. This was crucial for moving from a system-preference-only model to a user-controllable toggle.
- **Dark Selectors**: Practiced using the `dark:` prefix to style components conditionally (e.g., `bg-white dark:bg-slate-800`).

## 4. Animation & UX

- **Framer Motion**: Integrated `framer-motion` to add polish. Learned about `layout` props for smooth reordering and `AnimatePresence` for handling clear enter/exit animations when items are added or deleted.
- **Micro-interactions**: Added subtle scale effects on button clicks and hover states to make the application feel tactile and responsive.

## 5. TypeScript Best Practices

- **Type Safety**: Defined interfaces (`Todo`, `TodoInputProps`) to ensure data consistency across components.
- **Modern Syntax**: Encountered and resolved `verbatimModuleSyntax` issues by using explicit `import type` statements, aligning with modern bundler standards.

## Summary

This project went beyond a simple checklist; it was a deep dive into building production-ready features (persistence, theming, smooth UX) that users expect in modern web applications.
