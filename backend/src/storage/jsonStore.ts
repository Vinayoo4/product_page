import fs from 'fs/promises';
import path from 'path';

// Fix dataPath to resolve robustly relative to the process working directory, avoiding absolute container paths
const rootPath = path.resolve(process.cwd(), process.cwd().endsWith('backend') ? '../data' : 'data');

export async function readJson<T>(filename: string, defaultData: T): Promise<T> {
  const filePath = path.join(rootPath, filename);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as T;
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      await writeJson(filename, defaultData);
      return defaultData;
    }
    throw error;
  }
}

export async function writeJson<T>(filename: string, data: T): Promise<void> {
  const filePath = path.join(rootPath, filename);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
