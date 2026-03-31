# UrvanCyber - Online Tech School

A modern, animated online tech school platform built with Next.js 14, TypeScript, and Tailwind CSS. Features include user authentication, course modules, video upload placeholders, and beautiful animated UI.

![UrvanCyber Preview](./preview.png)

## Features

- 🎓 **Multiple Learning Modules**
  - Cybersecurity (Linux Basics, Fundamentals, Pro)
  - Networking (Basics, Administration, Security)
  - Cloud Computing (Foundations, AWS Essentials, Architecture)
  - AI & Machine Learning (Foundations, ML, Deep Learning)
  - DevOps (Introduction, Docker & Kubernetes, CI/CD)
  - Programming (Python, Web Development, Full Stack)

- 🔐 **User Authentication**
  - Sign up / Sign in with email
  - Persistent sessions using local storage
  - Protected dashboard routes

- 📚 **Course Features**
  - Detailed course outlines with weekly structure
  - Lesson types: Video, Lab, Quiz, Assignment
  - Progress tracking
  - Skill badges
  - Prerequisites system

- 🎬 **Video Upload Ready**
  - Video player placeholder with upload interface
  - Support for MP4, WebM, MOV formats
  - Admin mode for uploading course videos

- ✨ **Beautiful Animated UI**
  - Framer Motion animations
  - Glassmorphism design
  - Animated backgrounds with floating orbs
  - Terminal-style animations
  - Responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/urvan-tech-school.git
cd urvan-tech-school
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── signin/            # Sign in page
│   ├── signup/            # Sign up page
│   ├── dashboard/         # User dashboard
│   └── modules/           # Module & course pages
│       ├── page.tsx       # All modules
│       └── [moduleId]/    # Individual module
│           ├── page.tsx
│           └── courses/
│               └── [courseId]/
│                   └── page.tsx
├── components/            # Reusable components
│   ├── AnimatedBackground.tsx
│   ├── CourseCard.tsx
│   ├── Footer.tsx
│   ├── ModuleCard.tsx
│   ├── Navbar.tsx
│   └── VideoPlayer.tsx
├── data/
│   └── courses.ts         # Course & module data
├── store/
│   └── authStore.ts       # Zustand auth store
└── types/
    └── index.ts           # TypeScript types
```

## Adding Course Videos

To add videos to lessons:

1. The platform uses the `VideoPlayer` component with upload capability
2. Set `isAdmin={true}` on the VideoPlayer to show upload interface
3. Videos are stored and referenced via the `videoUrl` property in lesson data

Example:
```typescript
// In src/data/courses.ts
lessons: [
  {
    id: 'lesson-1',
    title: 'Introduction',
    videoUrl: '/videos/intro.mp4', // Add your video path
    // ...
  }
]
```

## Customization

### Colors

The color scheme is defined in `tailwind.config.ts`:

```typescript
colors: {
  urvan: {
    50: "#e6f7ff",
    100: "#b3e6ff",
    200: "#33CCFF",
    300: "#2699E6",
    400: "#1A66CC",
    500: "#0D33B3",
    600: "#000099",
    // ...
  }
}
```

### Adding New Modules

1. Add module data to `src/data/courses.ts`
2. Add color mapping in component files
3. Add icon mapping if using a new icon

## Backend Integration

This frontend is ready for backend integration. Key integration points:

1. **Authentication**: Replace local storage auth in `authStore.ts` with API calls
2. **Course Data**: Replace static data in `courses.ts` with API fetches
3. **Video Upload**: Implement actual file upload in `VideoPlayer.tsx`
4. **Progress Tracking**: Persist to database instead of local storage

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT License - feel free to use this for your own projects!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.




