import fs from "node:fs/promises";
import path from "node:path";

export async function copyFiles(from: string, to: string): Promise<void> {
  await fs.mkdir(to, { recursive: true });

  const entries = await fs.readdir(from, { withFileTypes: true });

  for (const entry of entries) {
    const fromPath = path.join(from, entry.name);
    const toPath = path.join(to, entry.name);

    if (entry.isDirectory()) {
      await copyFiles(fromPath, toPath);
    }
    else {
      await fs.copyFile(fromPath, toPath);
    }
  }
}

export async function replaceTokens(
  dir: string,
  tokens: Record<string, string>,
): Promise<void> {
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await replaceTokens(fullPath, tokens);
    }
    else if (entry.isFile()) {
      // Only process text files (skip binaries)
      const ext = path.extname(entry.name);
      const textExtensions = [".json", ".ts", ".tsx", ".js", ".jsx", ".md", ".txt", ".toml", ".yml", ".yaml", ".rs"];

      if (textExtensions.includes(ext)) {
        let content = await fs.readFile(fullPath, "utf-8");

        // Replace all tokens
        for (const [key, value] of Object.entries(tokens)) {
          const regex = new RegExp(`{{${key}}}`, "g");
          content = content.replace(regex, value);
        }

        await fs.writeFile(fullPath, content, "utf-8");
      }
    }
  }
}

export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  }
  catch {
    return false;
  }
}
