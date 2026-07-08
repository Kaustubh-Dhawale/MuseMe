import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_PROGRESS, type UserProgress } from "./types";

/**
 * Lightweight JSON-file "database" for the MVP. Progress lives in
 * data/progress.json (gitignored) and is read/written by the API routes.
 */
const DATA_DIR = path.join(process.cwd(), "data");
const PROGRESS_FILE = path.join(DATA_DIR, "progress.json");

export async function readProgress(): Promise<UserProgress> {
  try {
    const raw = await fs.readFile(PROGRESS_FILE, "utf8");
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export async function writeProgress(progress: UserProgress): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(PROGRESS_FILE, JSON.stringify(progress, null, 2), "utf8");
}
