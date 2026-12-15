import fs from "node:fs/promises";
import path from "node:path";
import {
  DiskFull,
  InvalidPath,
  PathExist,
  PathNotDirectory,
  PathPermissionDenied,
} from "../errors/index.js";

export const isPathExist = async (path: string): Promise<boolean> => {
  try {
    await fs.access(path);
    return true;
  } catch (error) {
    return false;
  }
};

export const isDirectory = async (path: string): Promise<boolean> => {
  try {
    const stat = await fs.stat(path);

    return stat.isDirectory();
  } catch (error) {
    return false;
  }
};

export const isFile = async (path: string): Promise<boolean> => {
  try {
    const stat = await fs.stat(path);

    return stat.isFile();
  } catch (error) {
    return false;
  }
};

export const deleteFile = async (path: string): Promise<void> => {
  if (!path) return;

  try {
    await fs.unlink(path);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return;
    }

    throw error;
  }
};

const isNodeError = (e: unknown): e is NodeJS.ErrnoException =>
  e instanceof Error && "code" in e;

export const createFolder = async (path: string): Promise<void> => {
  if (typeof path !== "string") {
    throw new InvalidPath({ given: path });
  }
  try {
    await fs.mkdir(path, { recursive: true });
  } catch (error) {
    if (isNodeError(error)) {
      switch (error.code) {
        case "EEXIST":
          throw new PathExist({ path });
        case "ENOTDIR":
          throw new PathNotDirectory({ path });
        case "EACCES":
        case "EPERM":
        case "EROFS":
          throw new PathPermissionDenied({ path });
        case "ENOSPC":
          throw new DiskFull({ path });
        case "ENAMETOOLONG":
        case "EINVAL":
          throw new InvalidPath({ given: path });
      }
    }
    throw error;
  }
};

export const createTempName = (name: string): string => {
  const extension = path.extname(name);
  const index = extension.length * -1 || name.length;

  const newName = `${name.slice(0, index)}.temp-${crypto.randomUUID()}${extension}`;

  return newName;
};
