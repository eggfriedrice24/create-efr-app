import type { UserChoices } from "./types.js";
import fs from "node:fs/promises";
import path from "node:path";
import { downloadTemplate } from "giget";
import { getAddonInstallers } from "./installers/addons.js";
import { getBaseInstaller } from "./installers/base.js";
import { replaceTokens } from "./utils/files.js";
import { updatePackageJson } from "./utils/package.js";

export async function scaffoldProject(choices: UserChoices): Promise<void> {
  const { projectName, platform, framework } = choices;
  const projectPath = path.join(process.cwd(), projectName);

  // Check if directory already exists
  try {
    await fs.access(projectPath);
    throw new Error(`Directory "${projectName}" already exists`);
  }
  catch {
    // Directory doesn't exist, we can proceed
  }

  // Get base installer (tauri-react, tauri-nextjs, web-react, web-nextjs)
  const baseInstaller = getBaseInstaller(platform, framework);

  // Download base template from GitHub
  await downloadTemplate(`github:${baseInstaller.templateRepo}#template`, {
    dir: projectPath,
    force: true,
  });

  // Replace tokens in files
  await replaceTokens(projectPath, {
    PROJECT_NAME: projectName,
    PROJECT_NAME_SNAKE: projectName.replace(/-/g, "_"),
    AUTHOR: "your-name", // Could be a prompt in future
  });

  // Install addons (TODO: implement addon merging)
  const addonInstallers = getAddonInstallers(choices.addons);

  // Update package.json with addon dependencies
  // Note: For now, addons will need to be installed manually or
  // we can create a separate addon system later
  if (addonInstallers.length > 0) {
    await updatePackageJson(projectPath, baseInstaller, addonInstallers, choices);
  }

  // Initialize git if requested
  if (choices.useGit) {
    // TODO: git init logic
  }
}
