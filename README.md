## 🖼️ Frontend Developer Challenge – Hiking Gallery

A **Next.js 16 + TypeScript** image gallery built as part of a **Frontend Developer Challenge** focused on performance, modern rendering patterns, and thoughtful user experience.

The goal of this challenge was to build a **responsive, hiking-themed gallery** that feels real-world — combining modern React Server Components, Next.js routing features, and efficient caching strategies.
I approached the project as if it were a production-grade app, prioritizing maintainability, reusability, and smooth interactions.

---

## 🚀 Live Demo

🔗 **[View Deployed App](https://gallery-sigma-mauve.vercel.app/)**

---

## 🎯 Challenge Objectives

* Achieve high performance through **optimized rendering and caching** strategies.
* Implement a **seamless gallery experience** using modern **Next.js 16 features** (parallel routes, intercepting routes).
* Provide a **smooth, flicker-free dark/light mode** using cookies for SSR persistence.
* Use **clean architecture**, **type safety**, and **consistent styling** without UI libraries.
* Handle **modal routing** gracefully — open as overlay, refresh navigates correctly, close returns to gallery.
* Employ **preloading, prefetching, and ISR** for enhanced user experience.

---

## 💡 Technical Summary

* **Data Source:** Images fetched from `mockapi.io` and `lorem.picsum` (with local fallback for reliability).
* **Rendering Strategy:** Incremental Static Regeneration (**ISR**) — adaptable if requirements evolve.
* **Styling:** Tailwind CSS v4 with `clsx`, `cva`, and `tailwind-merge` for variant-driven, composable UI.
* **Dark Mode:** Cookie-based persistence for smooth SSR hydration and no flicker.
* **Routing:** Leveraged **Parallel** and **Intercepting Routes** for in-place modal experience.
* **Animations:** Subtle, performance-friendly transitions built entirely with TailwindCSS.
* **Error Handling:** Custom error boundaries and status strategy handler for resilient UX.
* **Tooling:** Husky, Commitizen, Commitlint, and Prettier for clean commits and consistent formatting.

