/**
 * Hand-off between POST /api/export and the (print) route Playwright visits.
 * Uses a temp file rather than an in-process Map: Next.js dev (Turbopack) can
 * load Route Handlers and page renders through separate module instances, so
 * an in-memory singleton isn't reliably shared between them. The filesystem
 * always is. No database — files are written under the OS temp dir and
 * cleaned up right after each export.
 */
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import type { Content } from "@/types/assets";

const DIR = join(tmpdir(), "brand-asset-factory-exports");

async function filePath(id: string) {
  await mkdir(DIR, { recursive: true });
  return join(DIR, `${id}.json`);
}

export async function putExportContent(id: string, content: Content) {
  const path = await filePath(id);
  await writeFile(path, JSON.stringify(content), "utf-8");
}

export async function getExportContent(id: string): Promise<Content | undefined> {
  try {
    const path = await filePath(id);
    const raw = await readFile(path, "utf-8");
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export async function deleteExportContent(id: string) {
  try {
    const path = await filePath(id);
    await rm(path, { force: true });
  } catch {
    // ignore
  }
}
