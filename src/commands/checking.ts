import { isFile } from "../utils/fileHelper.js";
import { isVideoCommand } from "./execute.js";

export const isVideo = async (path: string): Promise<boolean> => {
  const isFileResult = await isFile(path);
  if (!isFileResult) return false;

  const isVideoCheck = await isVideoCommand(path);

  return isVideoCheck;
};
