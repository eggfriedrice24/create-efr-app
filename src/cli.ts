import type { UserChoices } from "./types.js";
import { spawn } from "node:child_process";
import path from "node:path";
import chalk from "chalk";
import ora from "ora";
import prompts from "prompts";
import { getUserChoices } from "./prompts.js";
import { scaffoldProject } from "./scaffold.js";

export async function runCLI(projectName?: string): Promise<void> {
  let choices: UserChoices;

  try {
    // Get user choices through prompts
    choices = await getUserChoices(projectName);
  }
  catch {
    // User cancelled
    console.log(chalk.yellow("\n👋 Cancelled. No changes made.\n"));
    process.exit(0);
  }

  // Scaffold the project
  const spinner = ora("Creating your project...").start();

  try {
    await scaffoldProject(choices);
    spinner.succeed(chalk.green("Project created successfully!"));

    // Ask about installing dependencies
    const { installDeps } = await prompts({
      type: "confirm",
      name: "installDeps",
      message: "Install dependencies now?",
      initial: true,
    });

    if (installDeps) {
      await installDependencies(choices);
    }

    // Print next steps
    printNextSteps(choices, installDeps);
  }
  catch (error) {
    spinner.fail(chalk.red("Failed to create project"));
    console.error(error);
    process.exit(1);
  }
}

async function installDependencies(choices: UserChoices): Promise<void> {
  const { projectName, packageManager } = choices;
  const projectPath = path.join(process.cwd(), projectName);

  const spinner = ora("Installing dependencies...").start();

  return new Promise((resolve, reject) => {
    const installProcess = spawn(packageManager, ["install"], {
      cwd: projectPath,
      stdio: "inherit",
      shell: true,
    });

    installProcess.on("close", (code) => {
      if (code === 0) {
        spinner.succeed(chalk.green("Dependencies installed successfully!"));
        resolve();
      }
      else {
        spinner.fail(chalk.red("Failed to install dependencies"));
        reject(new Error(`${packageManager} install exited with code ${code}`));
      }
    });

    installProcess.on("error", (error) => {
      spinner.fail(chalk.red("Failed to install dependencies"));
      reject(error);
    });
  });
}

function printNextSteps(choices: UserChoices, installedDeps: boolean): void {
  const { projectName, packageManager } = choices;

  console.log(chalk.bold("\n✨ Next steps:\n"));
  console.log(chalk.cyan(`  cd ${projectName}`));

  if (!installedDeps) {
    console.log(chalk.cyan(`  ${packageManager} install`));
  }

  if (choices.platform === "tauri") {
    console.log(chalk.cyan(`  ${packageManager} tauri dev`));
  }
  else {
    console.log(chalk.cyan(`  ${packageManager} dev`));
  }

  console.log(chalk.bold("\n📚 Check the README.md for more information.\n"));
}
