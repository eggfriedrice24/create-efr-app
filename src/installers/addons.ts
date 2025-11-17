import type { Addon, Installer } from "../types.js";

const addonMap: Record<Addon, Installer> = {
  "shadcn": {
    name: "shadcn/ui",
    dependencies: [
      "@radix-ui/react-slot",
      "class-variance-authority",
      "lucide-react",
    ],
    files: [
      { from: "addons/shadcn/components/ui", to: "src/components/ui" },
      { from: "addons/shadcn/lib", to: "src/lib" },
    ],
  },
  "tanstack-query": {
    name: "TanStack Query",
    dependencies: [
      "@tanstack/react-query",
    ],
    devDependencies: [
      "@tanstack/react-query-devtools",
    ],
    files: [
      { from: "addons/tanstack-query", to: "src/lib" },
    ],
  },
  "drizzle": {
    name: "Drizzle ORM",
    dependencies: [
      "drizzle-orm",
    ],
    devDependencies: [
      "drizzle-kit",
    ],
    files: [
      { from: "addons/drizzle", to: "src/db" },
    ],
  },
  "trpc": {
    name: "tRPC",
    dependencies: [
      "@trpc/server",
      "@trpc/client",
      "@trpc/react-query",
    ],
    files: [
      { from: "addons/trpc", to: "src/trpc" },
    ],
  },
};

export function getAddonInstallers(addons: Addon[]): Installer[] {
  return addons.map(addon => addonMap[addon]).filter(Boolean);
}
