# 🗓️ Interactive Wall Calendar

A beautifully crafted, highly interactive skeuomorphic Wall Calendar built with **Next.js & Tailwind CSS**. This project blends beautiful real-world physical design mechanics with robust digital calendar functionality.

![Wall Calendar Preview](https://images.unsplash.com/photo-1473496169904-658ba37448eb?q=80&w=2000&auto=format&fit=crop)

## ✨ Features

- **Hyper-Realistic Skeuomorphic Design**: Crafted with intricate SVG metallic shaders, precise drop shadows, spiral binding hoops, and an authentic nail & wire hook mechanism holding the calendar against the background.
- **Dynamic Thematic Image Banners**: The calendar features 12 beautiful, high-quality stock imagery headers that morph via Framer Motion when progressing across months.
- **Rich Date Range Picker**: Users can easily select a continuous range of dates simply by clicking starting and ending dates. Smooth spring animations trigger selection transitions.
- **Offline Holiday Engine**: Built-in, statically evaluated engine that computes and displays real Indian **National Holidays** and **Cultural Festivals**.
  - **National Holidays:** Tagged with an authentic Indian Tricolor theme gradient.
  - **Festivals:** Tagged with a vibrant pink-purple-blue gradient structure.
  - Tooltips smoothly preview the holiday names.
- **Persistent Notepad**: Includes a notebook-lined styled textarea that persistently saves your local monthly notes into `localStorage`. Notes update uniquely for every month you switch to.
- **Dark Mode Support**: Seamless transition between fully optimized Tailwind v4 dark themes and light themes without breaking typography visibility using `next-themes`.

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State & Dates**: `React Hooks` + [date-fns](https://date-fns.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### 1. Installation
Clone the repository and install the dependencies:
```bash
npm install
# or
yarn install
```

### 2. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

### 3. Open in Browser
Open [http://localhost:3000](http://localhost:3000) in your selected environment to interact with the Wall Calendar.

---

> Built meticulously with an obsession for physical design constraints translated into modern web techniques!
