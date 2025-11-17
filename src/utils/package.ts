import type { BaseInstaller } from "../installers/base.js";
import type { Installer, UserChoices } from "../types.js";
import fs from "node:fs/promises";
import path from "node:path";

export async function updatePackageJson(
  projectPath: string,
  baseInstaller: BaseInstaller,
  addonInstallers: Installer[],
  choices: UserChoices,
): Promise<void> {
  const packageJsonPath = path.join(projectPath, "package.json");
  const packageJson = JSON.parse(await fs.readFile(packageJsonPath, "utf-8"));

  // Collect all dependencies
  const allDependencies = [...baseInstaller.dependencies];
  const allDevDependencies = [...baseInstaller.devDependencies];

  for (const installer of addonInstallers) {
    if (installer.dependencies) {
      allDependencies.push(...installer.dependencies);
    }
    if (installer.devDependencies) {
      allDevDependencies.push(...installer.devDependencies);
    }
  }

  // Update package.json
  packageJson.dependencies = packageJson.dependencies || {};
  packageJson.devDependencies = packageJson.devDependencies || {};

  // Note: Versions should come from the template's package.json
  // For now, we'll use "latest" - in production, fetch actual versions
  for (const dep of allDependencies) {
    if (!packageJson.dependencies[dep]) {
      packageJson.dependencies[dep] = "latest";
    }
  }

  for (const dep of allDevDependencies) {
    if (!packageJson.devDependencies[dep]) {
      packageJson.devDependencies[dep] = "latest";
    }
  }

  // Update package manager field
  const packageManagerVersions: Record<string, string> = {
    pnpm: "pnpm@10.5.0",
    npm: "npm@10.0.0",
    yarn: "yarn@4.0.0",
    bun: "bun@1.0.0",
  };

  packageJson.packageManager = packageManagerVersions[choices.packageManager];

  // Write back
  await fs.writeFile(
    packageJsonPath,
    `${JSON.stringify(packageJson, null, 2)}\n`,
    "utf-8",
  );
}
