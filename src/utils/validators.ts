import { isCommandExist } from "../commands/checking.js";

export const isNumber = (input: any): boolean => {
  if (input !== 0 && !input) {
    return false;
  }

  if (typeof input === "number") return true;

  const processing = Number(input);
  return !Number.isNaN(processing);
};

export const checkCommands = async (
  types: Array<"ffmpeg" | "ffprobe">,
): Promise<"ffmpeg" | "ffprobe" | null> => {
  if (types.includes("ffmpeg")) {
    const isFfmpegExist = await isCommandExist("ffmpeg", ["-version"]);
    if (!isFfmpegExist) {
      return "ffmpeg";
    }
  }

  if (types.includes("ffprobe")) {
    const isFbrobeExist = await isCommandExist("ffprobe", ["-version"]);
    if (!isFbrobeExist) {
      return "ffprobe";
    }
  }

  return null;
};
