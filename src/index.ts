#!/usr/bin/env node
import chalk from "chalk";
import { Command } from "commander";
import { runCLI } from "./cli.js";

const program = new Command();

program
  .name("create-efr-app")
  .description("Scaffold modern full-stack applications with best practices")
  .version("0.0.1")
  .argument("[project-name]", "Name of the project")
  .action(async (projectName?: string) => {
    console.log(chalk.bold.cyan("\n🚀 Welcome to create-efr-app!\n"));
    await runCLI(projectName);
  });

program.parse();
