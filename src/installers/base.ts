import type { Framework, Platform } from "../types.js";

export type BaseInstaller = {
  templateRepo: string;
  dependencies: string[];
  devDependencies: string[];
};

export function getBaseInstaller(platform: Platform, framework: Framework): BaseInstaller {
  const key = `${platform}-${framework}` as const;

  const installers: Record<string, BaseInstaller> = {
    "tauri-react": {
      templateRepo: "eggfriedrice24/tauri-react-starter",
      dependencies: [
        "react",
        "react-dom",
        "@tauri-apps/api",
        "@tauri-apps/plugin-opener",
        "@tailwindcss/vite",
        "tailwindcss",
        "clsx",
        "tailwind-merge",
      ],
      devDependencies: [
        "@types/react",
        "@types/react-dom",
        "@vitejs/plugin-react",
        "vite",
        "typescript",
        "@tauri-apps/cli",
        "@antfu/eslint-config",
        "eslint",
        "eslint-plugin-format",
      ],
    },
    "tauri-nextjs": {
      templateRepo: "eggfriedrice24/tauri-nextjs-starter",
      dependencies: [
        "next",
        "react",
        "react-dom",
        "@tauri-apps/api",
        "@tauri-apps/plugin-opener",
      ],
      devDependencies: [
        "@types/react",
        "@types/react-dom",
        "typescript",
        "@tauri-apps/cli",
      ],
    },
    "web-react": {
      templateRepo: "eggfriedrice24/web-react-starter",
      dependencies: [
        "react",
        "react-dom",
        "@tailwindcss/vite",
        "tailwindcss",
        "clsx",
        "tailwind-merge",
      ],
      devDependencies: [
        "@types/react",
        "@types/react-dom",
        "@vitejs/plugin-react",
        "vite",
        "typescript",
        "@antfu/eslint-config",
        "eslint",
      ],
    },
    "web-nextjs": {
      templateRepo: "eggfriedrice24/web-nextjs-starter",
      dependencies: [
        "next",
        "react",
        "react-dom",
      ],
      devDependencies: [
        "@types/react",
        "@types/react-dom",
        "typescript",
      ],
    },
  };

  return installers[key] ?? installers["tauri-react"]!;
}
