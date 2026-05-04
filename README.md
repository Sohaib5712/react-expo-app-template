# Expo App Template

A professional, production-ready React Native + Expo template with modern tooling, best practices, and a complete component library.

## 🚀 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Expo SDK | ~52.0 |
| **Navigation** | Expo Router | ~4.0 (file-based) |
| **State** | Zustand | ^5.0 (+ AsyncStorage persist) |
| **Styling** | NativeWind + Tailwind CSS | v4 (CSS-first) |
| **Forms** | react-hook-form + Zod | Latest |
| **API** | Axios + TanStack Query | ^5.x |
| **Language** | TypeScript | ~5.3 |
| **Auth** | Full flow (Login/Register/Forgot Password) | Custom |
| **Code Quality** | ESLint + Prettier + Husky | Latest |

## 📁 Folder Structure

```
expo-app/
├── app/                          # Expo Router screens (file-based routing)
│   ├── _layout.tsx               # Root layout (QueryClient, StatusBar setup)
│   ├── index.tsx                 # Auth gate & redirect logic
│   ├── (auth)/                   # Unauthenticated group
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   └── (app)/(tabs)/             # Authenticated + tab navigation
│       ├── index.tsx (Home)
│       ├── explore.tsx
│       └── profile.tsx
├── src/
│   ├── components/
│   │   ├── ui/                   # Reusable primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Heading.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Avatar.tsx
│   │   │   ├── Divider.tsx
│   │   │   └── Loader.tsx
│   │   └── common/               # Composed components
│   │       ├── FormField.tsx     # react-hook-form integrated
│   │       └── ScreenWrapper.tsx # Safe area + keyboard handling
│   ├── hooks/
│   │   ├── useAuth.ts           # Login, register, logout mutations
│   │   └── useTheme.ts          # Dark/light mode toggle
│   ├── store/
│   │   └── authStore.ts         # Zustand (persisted to AsyncStorage)
│   ├── services/
│   │   ├── api.ts               # Axios instance + interceptors
│   │   └── authService.ts       # Auth API endpoints
│   ├── lib/
│   │   ├── utils.ts             # cn() for className merging
│   │   ├── validation.ts        # Zod schemas (login, register, etc.)
│   │   ├── storage.ts           # AsyncStorage wrapper
│   │   └── constants.ts         # API_URL, env vars, storage keys
│   ├── types/
│   │   ├── auth.ts
│   │   └── api.ts
│   └── theme/
│       ├── colors.ts
│       ├── typography.ts
│       └── index.ts
├── global.css                    # Tailwind v4 + @theme custom tokens
├── tailwind.config.js            # (removed — config now in global.css)
├── babel.config.js               # (nativewind/babel plugin removed in v5)
├── metro.config.js               # Metro + NativeWind integration
├── postcss.config.mjs            # PostCSS for Tailwind v4
├── tsconfig.json                 # Path alias: @/ → src/
├── .eslintrc.js
├── .prettierrc
├── .husky/pre-commit             # lint-staged on commit
├── .env.example
├── .env.development
├── .gitignore
├── app.json                      # Expo config
├── package.json
└── README.md (this file)
```

## ⚡ Quick Start

### Prerequisites

- **Node.js** 18+ and **pnpm** 8+ (or npm/yarn)
- **Expo CLI** (installed automatically with deps)

### Installation

```bash
# 1. Clone or copy this template
cp -r expo-app my-app && cd my-app

# 2. Install dependencies
pnpm install

# 3. Setup environment
cp .env.example .env.development

# 4. Start dev server
pnpm start

# 5. Open in Expo Go or press 'i'/'a' for iOS/Android
```

## 📜 Scripts

```bash
pnpm start          # Start Expo dev server
pnpm ios            # Open iOS simulator
pnpm android        # Open Android emulator
pnpm web            # Start web bundle
pnpm lint           # Run ESLint
pnpm format         # Format code with Prettier
pnpm type-check     # TypeScript type checking
```

## 🎨 Features

### ✅ Authentication System
- Full auth flow: Login → Register → Forgot Password
- All forms use `react-hook-form` + `Zod` for validation
- JWT token stored in `AsyncStorage` via Zustand persist
- Auto-redirect to login on 401 (Axios interceptor)
- Protected routes via Expo Router layouts

### ✅ Component Library
**UI Primitives:** Button, Input, Text, Heading, Card, Badge, Avatar, Divider, Loader

**Composed:** FormField (auto-wired with react-hook-form), ScreenWrapper (safe area + keyboard)

All components:
- Support `dark:` Tailwind prefix for dark mode
- Typed props with TypeScript
- Themed via `useTheme()` hook
- Built with NativeWind v5 + Tailwind CSS v4

### ✅ Dark/Light Mode
- Toggle via button (persisted to AsyncStorage)
- Automatic system preference detection
- All components use `dark:` Tailwind variants
- Theme state in Zustand + `useColorScheme()` from NativeWind

### ✅ API Layer
- Axios instance with auto-auth token injection
- TanStack Query (React Query) for data fetching & caching
- 401 handling auto-clears auth + redirects
- Example: `authService.login()`, `authService.register()`

### ✅ Forms & Validation
```tsx
const { control } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

<FormField name="email" control={control} label="Email" ... />
```
No manual error handling per field — `<FormField>` handles it all.

### ✅ State Management
- Zustand store with AsyncStorage persistence
- Auto-rehydration on app load
- Single source of truth for auth + user data
- Minimal boilerplate

### ✅ Code Quality
- TypeScript strict mode
- ESLint + Prettier on every commit (Husky + lint-staged)
- Path alias `@/` → `src/` for cleaner imports
- No console warnings or errors in dev

## 🔧 Configuration

### Environment Variables

Create `.env.development` (`.env.example` provided):

```bash
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_APP_NAME=MyApp
EXPO_PUBLIC_APP_ENV=development
```

Access in code:
```ts
import { API_URL } from '@/lib/constants';
```

### Customizing Colors & Typography

Edit `global.css` using Tailwind v4's `@theme` directive:

```css
@theme {
  --color-primary-500: #3b82f6;
  --font-sans: 'CustomFont', sans-serif;
}
```

Then use in components:
```tsx
<Button className="bg-primary-500 dark:bg-primary-400" />
```

### Adding New Pages

1. Create file in `app/` directory
2. Expo Router auto-generates routes
3. Use `<Link>` for navigation

```tsx
// app/(app)/settings.tsx
import { ScreenWrapper } from '@/components/common/ScreenWrapper';
import { Heading } from '@/components/ui';

export default function SettingsScreen() {
  return (
    <ScreenWrapper>
      <Heading level="h2">Settings</Heading>
    </ScreenWrapper>
  );
}
```

### API Integration

Add endpoints to `src/services/authService.ts`:

```ts
export const authService = {
  login: (data: LoginInput) => 
    api.post<ApiResponse<AuthResponse>>('/auth/login', data),
  
  // Add more endpoints...
  fetchProfile: () =>
    api.get<ApiResponse<User>>('/auth/profile'),
};
```

Then use in components:

```ts
const { data: profile } = useQuery({
  queryKey: ['profile'],
  queryFn: () => authService.fetchProfile(),
});
```

## 🎯 Best Practices Used

1. **File-based routing** — Expo Router auto-generates routes from folder structure
2. **Protected routes** — Layout files redirect based on auth state
3. **Reusable components** — All UI primitives accept `className` for NativeWind
4. **Form patterns** — `<FormField>` eliminates per-field boilerplate
5. **Type safety** — Strict TypeScript, Zod runtime validation
6. **API consistency** — Axios interceptors for auth, TanStack Query for caching
7. **Dark mode first** — Components built with `dark:` variants from the start
8. **Pre-commit linting** — Husky + lint-staged catch issues before push
9. **Environment separation** — `.env.example` for secrets, EXPO_PUBLIC_* for build-time constants

## 📦 Dependencies Overview

### Production
- **expo** — React Native framework
- **expo-router** — File-based navigation
- **nativewind** — Tailwind CSS for React Native (v5 + Tailwind v4)
- **zustand** — Lightweight state management
- **react-hook-form + zod** — Form validation
- **axios** — HTTP client
- **@tanstack/react-query** — Data fetching & caching

### Development
- **TypeScript** — Type safety
- **ESLint** — Code linting
- **Prettier** — Code formatting
- **Husky** — Git hooks
- **lint-staged** — Run linting on staged files

## 🔄 Package Manager: pnpm

This template uses **pnpm** for faster, more efficient dependency management.

### Why pnpm?
- ⚡ **Faster installs** — Uses global store + hard links
- 💾 **Disk efficient** — Shared dependencies across projects
- 🔒 **Stricter lockfile** — Better reproducibility
- 📦 **Monorepo ready** — Built-in workspace support

### Migration from npm

If you previously used npm:

```bash
# Remove old lockfile and node_modules
rm -rf package-lock.json node_modules

# Install with pnpm
pnpm install

# All scripts work the same
pnpm start
pnpm add <package>
pnpm remove <package>
```

## 🚀 Deployment

### EAS Build (Recommended)

```bash
# Install EAS CLI
pnpm add -g eas-cli

# Initialize EAS
eas build:configure

# Build for iOS/Android
eas build --platform ios
eas build --platform android
```

### Manual Build

```bash
# Generate native projects
eas build:configure

# Or build locally
pnpm ios      # Uses Xcode
pnpm android  # Uses Android Studio
```

## 🐛 Troubleshooting

### Metro cache issues
```bash
pnpm start --clear
```

### NativeWind not working
```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### TypeScript errors
```bash
pnpm type-check
```

### Husky pre-commit hook fails
```bash
# Manually run linting
pnpm lint --fix
pnpm format
```

## 📝 License

MIT

---

**Ready to ship** — This template includes everything a production app needs: auth, forms, state management, API integration, styling, dark mode, and code quality tools. Happy building! 🎉
