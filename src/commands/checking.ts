import {
  DirectoryNotFound,
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidPath,
  InvalidSecond,
  NotFile,
  NotVideo,
} from "../errors/index.js";
import type { Tool } from "../types/video.types.js";
import { ensureTool } from "../utils/cacheTools.js";
import { createFolder, isDirectory, isFile } from "../utils/fileHelper.js";
import { isNumber } from "../utils/validators.js";
import { isVideoCommand } from "./execute.js";

export const isVideo = async (
  path: string,
  ffprobeExcPath: string,
): Promise<boolean> => {
  const isFileResult = await isFile(path);
  if (!isFileResult) return false;

  const isVideoCheck = await isVideoCommand(path, ffprobeExcPath);

  return isVideoCheck;
};

export const isToolExist = async (checks: Array<Tool>) => {
  const ffmpeg = checks.find((check) => check.type === "ffmpeg");
  const ffprobe = checks.find((check) => check.type === "ffprobe");

  if (ffmpeg) {
    await ensureTool(ffmpeg, FFmpegNotFound);
  }

  if (ffprobe) {
    await ensureTool(ffprobe, FFprobeNotFound);
  }
};

export const isValidVideo = async (
  input_path: string,
  ffprobeExcPath: string = "ffprobe",
): Promise<string> => {
  const isFileResult = await isFile(input_path);
  if (!isFileResult) throw new NotFile({ input_path });

  const isVideoResult = await isVideoCommand(input_path, ffprobeExcPath);

  if (!isVideoResult) throw new NotVideo({ input_path });

  return structuredClone(input_path);
};

export const checkDestination = async (
  destination: string,
  input: string,
  ffprobeExcPath: string,
  ffmpegExcPath: string,
  mkdir?: boolean,
): Promise<string> => {
  if (typeof destination !== "string" || !destination.trim()) {
    throw new InvalidPath({ given: destination });
  }

  const makeDir = !mkdir ? !!mkdir : mkdir === true;
  const isOutputPath = await isDirectory(destination);

  if (!isOutputPath) {
    if (!makeDir) throw new DirectoryNotFound({ input: destination });

    await createFolder(destination);
  }

  await isToolExist([{ type: "ffmpeg", tool: ffmpegExcPath }]);
  const input_path = await isValidVideo(input, ffprobeExcPath);

  return input_path;
};

export const checkSeconds = (
  start: unknown,
  end: unknown,
  duration: number | undefined,
): { start: number; end: number; duration: number } => {
  if (!duration) {
    throw new InvalidSecond("Could not extract the video duration", {
      start: null,
      end: null,
      duration: duration,
    });
  }

  if (!isNumber(start)) {
    throw new InvalidSecond(
      "Expected a non-negative finite number for the timestamp.",
      {
        start: start,
        end: end,
        duration,
      },
    );
  }

  if (!isNumber(end)) {
    throw new InvalidSecond(
      "Expected a non-negative finite number for the timestamp.",
      {
        start: start,
        end: end,
        duration,
      },
    );
  }

  const startSecond = Number(start);
  const endSecond = Number(end);

  if (!Number.isFinite(startSecond)) {
    throw new InvalidSecond(
      "Expected a non-negative finite number for the timestamp.",
      {
        start: startSecond,
        end: endSecond,
        duration,
      },
    );
  }

  if (!Number.isFinite(endSecond)) {
    throw new InvalidSecond(
      "Expected a non-negative finite number for the timestamp.",
      {
        start: startSecond,
        end: endSecond,
        duration,
      },
    );
  }

  if (startSecond < 0) {
    throw new InvalidSecond(
      "Expected a non-negative finite number for the timestamp.",
      {
        start: startSecond,
        end: endSecond,
        duration,
      },
    );
  }

  if (endSecond - startSecond <= 0) {
    throw new InvalidSecond("Start time must be less than end time.", {
      start: startSecond,
      end: endSecond,
      duration,
    });
  }

  if (endSecond > duration) {
    throw new InvalidSecond("End time exceeds the video duration.", {
      start: startSecond,
      end: endSecond,
      duration,
    });
  }

  return { start: startSecond, end: endSecond, duration };
};
