# 📝 BlogApp

A modern, responsive Blog Application built with **React 19**, **TypeScript**, **React Router v7**, and **Vite**.

---

## 🚀 Features

- **Authentication System**
  - Modern, responsive **Login** and **Sign Up** pages with card layouts.
  - Form validation and dynamic feedback handling.
- **Routing Architecture**
  - Separation of **Public Routes** (`/`, `/login`, `/signup`) and **Private Routes** (`/blogs`, `/myblogs`, `/blogs-editor`).
  - Fallback **404 Not Found** page handling.
- **Blog Features (In Progress / Scaffolded)**
  - **Blog Feed**: Browse through published articles.
  - **My Blogs**: Manage user-authored posts.
  - **Blog Editor**: Create and edit rich content.
- **Modern Styling**: Custom CSS with smooth gradients, card glassmorphism, and responsive design.

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (modular stylesheets)
- **Linting**: ESLint with TypeScript & React Hooks rules

---

## 📂 Project Structure

```text
BlogAppWeek2/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components (Navbar, etc.)
│   ├── context/            # React Contexts (AuthContext, BlogContext)
│   ├── pages/              # Page views
│   │   ├── Login.tsx       # Login & SignUp components
│   │   ├── Blogs.tsx       # Main blogs list
│   │   ├── MyBlogs.tsx     # User's blogs
│   │   ├── BlogsEditor.tsx # Blog creation & editing
│   │   ├── NotFound.tsx    # 404 Error page
│   │   └── Styles/         # Page-specific styling (Auth.css, etc.)
│   ├── routes/             # Route configurations
│   │   ├── PublicRoutes.tsx   # Public routes (Auth)
│   │   └── PrivateRoutes.tsx  # Protected routes
│   ├── services/           # API and data services
│   ├── types/              # TypeScript interfaces & types
│   ├── App.tsx             # Root application component
│   ├── main.tsx            # Application entry point with BrowserRouter
│   └── index.css           # Global styles
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚦 Getting Started

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or newer recommended).

### 2. Installation
Clone or navigate to the repository folder, then install dependencies:
```bash
npm install
```

### 3. Running the Development Server
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Building for Production
To build the application for deployment:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 📜 Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| **dev** | `npm run dev` | Starts the Vite development server with HMR |
| **build** | `npm run build` | Compiles TypeScript and builds production bundle |
| **preview** | `npm run preview` | Locally previews the production build |
| **lint** | `npm run lint` | Runs ESLint to check for code issues |

---

## 📌 Upcoming Enhancements

- [ ] Connect Authentication to Backend API / Firebase.
- [ ] Implement global state management using React Context for user sessions.
- [ ] Add CRUD operations for blogs (Create, Read, Update, Delete).
- [ ] Add rich text editing capabilities in `BlogsEditor`.
