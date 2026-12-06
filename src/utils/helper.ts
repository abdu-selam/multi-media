import {
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidMime,
  InvalidPath,
  InvalidSecond,
  InvalidSecondLimit,
  InvalidSecondLimitStart,
  InvalidVideoError,
  PathNotExist,
} from "../errors/video.error.js";
import type { ErrorTypes } from "../types/video.types.js";
import { randomInt } from "node:crypto";

export const formatedSize = (byte: number): string => {
  if (byte < 1024) {
    return `${byte.toFixed(2)} byte${byte > 1 ? "s" : ""}`;
  }

  const kiloByte = byte / 1024;
  if (kiloByte < 1024) {
    return `${kiloByte.toFixed(2)} KB`;
  }

  const megaByte = kiloByte / 1024;
  if (megaByte < 1024) {
    return `${megaByte.toFixed(2)} MB`;
  }

  return `${(megaByte / 1024).toFixed(2)} GB`;
};

export const formatedTime = (time: number): string => {
  if (time < 60) {
    return `${time.toFixed(2)} sec`;
  }

  const minutes = time / 60;
  if (minutes < 60) {
    return `${minutes.toFixed(2)} min`;
  }

  return `${(minutes / 60).toFixed(2)} hour`;
};

export const raiseError = (
  type: ErrorTypes,
  message: string = "",
): never | void => {
  const errorTypes = {
    notvideo: InvalidVideoError,
    ffprone: FFprobeNotFound,
    ffprobe: FFprobeNotFound,
    ffmpeg: FFmpegNotFound,
    path: InvalidPath,
    nopath: PathNotExist,
    second: InvalidSecond,
    limit: InvalidSecondLimit,
    limitSecond: InvalidSecondLimitStart,
    mime: InvalidMime,
  };

  if (Object.keys(errorTypes).includes(type)) {
    if (type === "mime") {
      throw new errorTypes[type](message);
    }

    throw new errorTypes[type]();
  }
};

export const generateName = (ext: string, perfix: "video" | "audio" = "video"): string => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const random = Array.from(
    { length: 8 },
    () => chars[randomInt(chars.length)],
  ).join("");

  return `${perfix}-${Date.now()}-${random}.${ext}`;
};
