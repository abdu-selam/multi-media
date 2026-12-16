import type {
  AudioFormatConfig,
  AudioMimeTypes,
  VideoFormatConfig,
  VideoMimeTypes,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
} from "../types/video.types.js";
import path from "node:path";
import { parseFileName } from "../utils/helper.js";
import { InvalidMime, PathExist } from "../errors/index.js";
import {
  AUDIO_COMMAND_FLAGS,
  audioFormats,
  videoFormats,
} from "../data/formats.js";
import { isPathExist } from "../utils/fileHelper.js";

export const videoConvertArgs = async (
  input: string,
  output: string,
  mime: VideoMimeTypes,
  options?: VideoOption,
): Promise<Array<string>> => {
  const mimeFormal = (
    typeof mime === "string" ? mime.toLowerCase() : ""
  ) as VideoMimeTypes;
  if (!Object.hasOwn(videoFormats, mimeFormal)) {
    throw new InvalidMime(`Invalid video mime type`, {
      valids: Object.keys(videoFormats),
      given: mime,
      type: "video",
    });
  }

  const config: VideoFormatConfig = videoFormats[mimeFormal];

  const videoName = parseFileName(config.extension, options?.name);
  const outputPath = path.join(output, videoName);

  const overide =
    typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y";

  if (overide === "-n") {
    const isExist = await isPathExist(outputPath);
    if (isExist) {
      throw new PathExist({ path: outputPath });
    }
  }

  return [
    overide,
    "-i",
    input,
    "-c:v",
    config.videoCodec,
    ...(config.videoArgs ?? []),
    "-c:a",
    config.audioCodec,
    ...(config.audioArgs ?? []),
    ...(config.outputArgs ?? []),
    "-f",
    config.ffmpegFormat,
    "-progress",
    "pipe:1",
    "-nostats",
    `${outputPath}`,
  ];
};

export const audioConvertArgs = async (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  options?: VideoOption,
): Promise<Array<string>> => {
  const validMimes: Array<AudioMimeTypes> = Object.keys(
    audioFormats,
  ) as AudioMimeTypes[];
  const mimeFormal = (
    typeof mime === "string" ? mime.toLowerCase() : ""
  ) as AudioMimeTypes;

  if (!validMimes.includes(mimeFormal)) {
    throw new InvalidMime(`Invalid audio mime type`, {
      valids: validMimes,
      given: mime,
      type: "audio",
    });
  }

  const config: AudioFormatConfig = audioFormats[mimeFormal];
  const audioName = parseFileName(config.extension, options?.name, "audio");

  const outputPath = path.join(output, audioName);

  const overide =
    typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y";

  if (overide === "-n") {
    const isExist = await isPathExist(outputPath);
    if (isExist) {
      throw new PathExist({ path: outputPath });
    }
  }

  const terminalArgs: string[] = [overide, "-i", input, "-vn", "-map", "0:a:0"];

  for (const [key, flag] of Object.entries(AUDIO_COMMAND_FLAGS)) {
    const value = config[key as keyof AudioFormatConfig];
    if (value === undefined || value === null) continue;
    terminalArgs.push(flag, String(value));
  }

  terminalArgs.push("-progress", "pipe:1", "-nostats", outputPath);

  return terminalArgs;
};

export const trimVideoArgs = async (
  input: string,
  output: string,
  start: number,
  end: number,
  options?: VideoTrimOption | VideoSplitOption,
  name?: string,
): Promise<Array<string>> => {
  const ext = path.parse(input).ext.slice(1).toLowerCase();

  const key = (
    Object.hasOwn(videoFormats, ext) ? ext : "mp4"
  ) as VideoMimeTypes;
  const config = videoFormats[key];

  const videoName = parseFileName(config.extension, name);
  const outputPath = path.join(output, videoName);

  const overide =
    typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y";

  if (overide === "-n") {
    const isExist = await isPathExist(outputPath);
    if (isExist) {
      throw new PathExist({ path: outputPath });
    }
  }

  const duration = end - start;

  const terminalArgs: Array<string> = [
    overide,
    "-ss",
    start.toFixed(3),
    "-i",
    input,
    "-t",
    duration.toFixed(3),
    "-map",
    "0:v?",
    "-map",
    "0:a?",
  ];

  if (options?.copy) {
    terminalArgs.push("-c", "copy", "-avoid_negative_ts", "make_zero");
  } else {
    terminalArgs.push(
      "-c:v",
      config.videoCodec,
      ...(config.videoArgs ?? []),
      "-c:a",
      config.audioCodec,
      ...(config.audioArgs ?? []),
    );
  }

  terminalArgs.push(
    ...(config.outputArgs ?? []),
    "-f",
    config.ffmpegFormat,
    "-progress",
    "pipe:1",
    "-nostats",
    outputPath,
  );

  return terminalArgs;
};
