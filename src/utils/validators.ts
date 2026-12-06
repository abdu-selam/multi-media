import { isComandExist } from "../comands/checking.js";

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
    const isFfmpegeExist = await isComandExist("ffmpeg", ["-version"]);
    if (!isFfmpegeExist) {
      return "ffmpeg";
    }
  }

  if (types.includes("ffprobe")) {
    const isFbroneExist = await isComandExist("ffprobe", ["-version"]);
    if (!isFbroneExist) {
      return "ffprobe";
    }
  }

  return null;
};
