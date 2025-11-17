export type Platform = "tauri" | "web";
export type Framework = "react" | "nextjs";
export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

export type Addon = "shadcn" | "drizzle" | "trpc" | "tanstack-query";

export type UserChoices = {
  projectName: string;
  platform: Platform;
  framework: Framework;
  addons: Addon[];
  packageManager: PackageManager;
  useGit: boolean;
  useCICD: boolean;
};

export type Installer = {
  name: string;
  dependencies?: string[];
  devDependencies?: string[];
  files?: FileOperation[];
  postInstall?: (projectPath: string, choices: UserChoices) => Promise<void>;
};

export type FileOperation = {
  from: string;
  to: string;
};
