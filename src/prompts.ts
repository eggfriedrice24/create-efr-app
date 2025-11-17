import type { UserChoices } from "./types.js";
import prompts from "prompts";

export async function getUserChoices(initialProjectName?: string): Promise<UserChoices> {
  const response = await prompts(
    [
      {
        type: initialProjectName ? null : "text",
        name: "projectName",
        message: "What is your project named?",
        initial: "my-app",
        validate: (value: string) => {
          if (!value)
            return "Project name is required";
          if (!/^[\w-]+$/.test(value)) {
            return "Project name can only contain letters, numbers, dashes and underscores";
          }
          return true;
        },
      },
      {
        type: "select",
        name: "platform",
        message: "What type of app are you building?",
        choices: [
          { title: "Desktop (Tauri)", value: "tauri", description: "Cross-platform desktop app with Rust backend" },
          { title: "Web", value: "web", description: "Web application" },
        ],
        initial: 0,
      },
      {
        type: "select",
        name: "framework",
        message: "Which framework would you like to use?",
        choices: [
          { title: "React (Vite)", value: "react", description: "Fast, minimal React setup with Vite" },
          { title: "Next.js", value: "nextjs", description: "Full-stack React framework" },
        ],
        initial: 0,
      },
      {
        type: "multiselect",
        name: "addons",
        message: "Which additional features would you like?",
        choices: [
          { title: "shadcn/ui", value: "shadcn", description: "Beautiful UI components", selected: true },
          { title: "TanStack Query", value: "tanstack-query", description: "Powerful data fetching" },
          { title: "Drizzle ORM", value: "drizzle", description: "TypeScript ORM" },
          { title: "tRPC", value: "trpc", description: "End-to-end typesafe APIs" },
        ],
        hint: "- Space to select. Return to submit",
      },
      {
        type: "select",
        name: "packageManager",
        message: "Which package manager?",
        choices: [
          { title: "pnpm", value: "pnpm", description: "Fast, efficient (recommended)" },
          { title: "npm", value: "npm" },
          { title: "yarn", value: "yarn" },
          { title: "bun", value: "bun" },
        ],
        initial: 0,
      },
      {
        type: "confirm",
        name: "useGit",
        message: "Initialize git repository?",
        initial: true,
      },
      {
        type: "confirm",
        name: "useCICD",
        message: "Add GitHub Actions CI/CD?",
        initial: true,
      },
    ],
    {
      onCancel: () => {
        throw new Error("User cancelled");
      },
    },
  );

  return {
    projectName: initialProjectName || response.projectName,
    platform: response.platform,
    framework: response.framework,
    addons: response.addons || [],
    packageManager: response.packageManager,
    useGit: response.useGit,
    useCICD: response.useCICD,
  };
}
