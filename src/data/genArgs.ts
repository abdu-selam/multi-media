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
import { generateName } from "../utils/helper.js";
import { InvalidMime } from "../errors/video.error.js";
import { AUDIO_COMMAND_FLAGS, audioFormats, videoFormats } from "./formats.js";

export const videoConvertArgs = (
  input: string,
  output: string,
  mime: VideoMimeTypes,
  options?: VideoOption
): Array<string> => {
  if (!Object.hasOwn(videoFormats, mime)) {
    throw new InvalidMime(`Invalid video mime type`, {
      valids: Object.keys(videoFormats),
      given: mime,
      type: "video",
    });
  }

  const config: VideoFormatConfig = videoFormats[mime];
  const baseName =
    options?.name && options?.name.trim()
      ? path.basename(options?.name.trim())
      : generateName(config.extension);

  const videoName = baseName.endsWith(`.${config.extension}`) ?
    baseName : `${baseName}.${config.extension}`
  const outputPath = path.join(output, videoName);

  return [
    "-y",
    "-i", input,
    "-c:v", config.videoCodec,
    ...(config.videoArgs ?? []),
    "-c:a", config.audioCodec,
    ...(config.audioArgs ?? []),
    ...(config.outputArgs ?? []),
    "-f", config.ffmpegFormat,
    "-progress",
    "pipe:1",
    "-nostats",
    `${outputPath}`,
  ];
};

export const audioConvertArgs = (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  options?: VideoOption
): Array<string> => {
  const validMimes: Array<AudioMimeTypes> = Object.keys(audioFormats) as AudioMimeTypes[];

  if (!validMimes.includes(mime)) {
    throw new InvalidMime(`Invalid audio mime type`, {
      valids: validMimes,
      given: mime,
      type: "audio",
    });
  }

  const config: AudioFormatConfig = audioFormats[mime];
  const terminalArgs: string[] = ["-y", "-i", input, "-vn", "-map", "0:a:0"];

  for (const [key, flag] of Object.entries(AUDIO_COMMAND_FLAGS)) {
    const value = config[key as keyof AudioFormatConfig]
    if (value === undefined || value === null) continue
    terminalArgs.push(flag, String(value));
  }

  const baseName = options?.name
    ? path.basename(options.name)
    : generateName(config.extension, "audio");

  const audioName = baseName.toLowerCase().endsWith(`.${config.extension}`)
    ? baseName
    : `${baseName}.${config.extension}`;

  const outputPath = path.join(output, audioName);

  terminalArgs.push("-progress", "pipe:1", "-nostats", outputPath);

  return terminalArgs;
};

export const trimVideoArgs = async (
  input: string,
  output: string,
  start: number,
  end: number,
  options?: VideoTrimOption | VideoSplitOption,
  name?: string
): Promise<Array<string>> => {
  const ext = path.parse(input).ext;
  const terminalArgs: Array<string> = [
    "-i",
    input,
    "-ss",
    `${start}`,
    "-t",
    `${end - start}`,
  ];

  if (options?.copy) {
    terminalArgs.push("-c", "copy");
  } else {
    terminalArgs.push("-c:v", "libx264", "-c:a", "aac");
  }

  const videoName = typeof name === "string" ? name : generateName(ext);
  let outputPath = path.join(output, videoName);

  terminalArgs.push("-progress", "pipe:1", "-nostats", outputPath);

  return terminalArgs;
};
