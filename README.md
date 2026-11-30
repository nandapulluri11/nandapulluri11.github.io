# Nanda Kishore — Developer Portfolio

A production-quality, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, and **Zod**.

## Features

- **Dark & Light Theme**: Persisted in `localStorage` with system-preference detection and flash-free initial load.
- **Interactive Project Showcase**: Category filtering (`All`, `Full Stack`, `Web Development`, `AI / Machine Learning`, `Computer Vision`, `In Progress`), accurate project statuses, and desktop 3D card tilt.
- **Accessible & Motion-Aware**: Semantic HTML, keyboard focus states, skip-to-content link, reduced-motion support, and custom cursor disabled on touch devices.
- **Real Contact Form Integration**: Validated with Zod + React Hook Form, honeypot spam protection, rate-limiting, and real delivery via [Web3Forms](https://web3forms.com/) (with an honest fallback to `mailto:` if the API key is not configured).
- **Modular Data Architecture**: Personal info, skills, projects, and achievements live in `src/data/` for effortless updates.

## Setup & Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (for real contact form submissions):
   Copy `.env.example` to `.env` and add your Web3Forms public access key:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Type-check, lint, and build for production**:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

## Future Updates (Assets & Content)

- **Profile Photo**: Replace `src/assets/profile-placeholder.svg` or update the import in `src/components/Hero.tsx`.
- **Resume PDF**: Place your PDF in `public/` (e.g. `public/Nanda_Kishore_Resume.pdf`) and set `resumeUrl: '/Nanda_Kishore_Resume.pdf'` in `src/data/personal.ts`.
- **Project Screenshots**: Add images to `public/projects/` and set `screenshotUrl` in `src/data/projects.ts`.

- **Profile Photo**: Replace `src/assets/profile-placeholder.svg` or update the import in `src/components/Hero.tsx`.
- **Resume PDF**: Place your PDF in `public/` (e.g. `public/Nanda_Kishore_Resume.pdf`) and set `resumeUrl: '/Nanda_Kishore_Resume.pdf'` in `src/data/personal.ts`.
- **Project Screenshots**: Add images to `public/projects/` and set `screenshotUrl` in `src/data/projects.ts`.

