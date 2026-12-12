import fs from "node:fs/promises";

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
    return false
  }
};

export const isFile = async (path: string): Promise<boolean> => {
  try {
    const stat = await fs.stat(path);

    return stat.isFile();
  } catch (error) {
    return false
  }
};

export const deleteFile = async (path: string): Promise<void> => {
    if (!path) return;

    try {
        await fs.unlink(path);
    } catch (error) {
        if (
            error instanceof Error &&
            "code" in error &&
            error.code === "ENOENT"
        ) {
            return;
        }

        throw error;
    }
};
