# Smooth Icon Library 🎨

> **The Premium Side of Open-Source.** > Crafted from scratch with an independent spirit. A flawless, completely free icon library designed to give your React and React Native projects the high-end touch they deserve.

## ✨ Features

- 🚀 **Universal:** 100% compatible with both web (React/Next.js) and mobile (React Native/Expo).
- 🎨 **Customizable:** Easily adjust the size, color, and `strokeWidth` properties to fit your design perfectly.
- ⚡ **Tree-Shaking:** Only the icons you actually use are included in your final bundle. Zero bloat.
- 🔍 **TypeScript Support:** Built with TypeScript to provide an excellent developer experience with full auto-completion (Intellisense).

## 📦 Installation

With npm:

```bash
npm install smooth-icon
```

With Yarn:

```bash
yarn add smooth-icon
```

With pnpm:

```bash
pnpm add smooth-icon
```

## 💻 Usage

The core strength of this library is that it uses the exact same syntax regardless of your platform.

```tsx
import SmoothIcon from "smooth-icon";

export default function App() {
  return (
    <div style={{ display: "flex", gap: "16px" }}>
      {/* Standard usage */}
      <SmoothIcon name="person" size={24} color="#58330C" />

      {/* Usage with Tailwind CSS (Web) */}
      <SmoothIcon
        name="arrow-right"
        size={32}
        className="text-black hover:text-[#EF7C00] transition-colors"
      />
    </div>
  );
}
```

## 🛠️ License

MIT License - Completely free and open-source!
