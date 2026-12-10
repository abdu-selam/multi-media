import { isCommandExist } from "../commands/checking.js";

export const isNumber = (input: unknown): boolean => {
  if (typeof input === "number") {
    return !Number.isNaN(input)
  };

  if (typeof input !== "string")
    return false

  const value = input.trim()
  if (!value) {
    return false;
  }


  const processing = Number(value);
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
