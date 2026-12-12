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
import { AUDIO_COMMAND_FLAGS, audioFormats, videoFormats } from "../data/formats.js";

export const videoConvertArgs = (
  input: string,
  output: string,
  mime: VideoMimeTypes,
  options?: VideoOption
): Array<string> => {
  if (!Object.hasOwn(videoFormats, mime.toLowerCase())) {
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

  const overide = typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y"

  return [
    overide,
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

  if (!validMimes.includes(mime.toLowerCase() as AudioMimeTypes)) {
    throw new InvalidMime(`Invalid audio mime type`, {
      valids: validMimes,
      given: mime,
      type: "audio",
    });
  }

  const config: AudioFormatConfig = audioFormats[mime];

  const overide = typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y"
  const terminalArgs: string[] = [overide, "-i", input, "-vn", "-map", "0:a:0"];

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

export const trimVideoArgs = (
  input: string,
  output: string,
  start: number,
  end: number,
  options?: VideoTrimOption | VideoSplitOption,
  name?: string
): Array<string> => {
  const ext = path.parse(input).ext.slice(1).toLowerCase()

  const key = (Object.hasOwn(videoFormats, ext) ? ext : "mp4") as VideoMimeTypes;
  const config = videoFormats[key]

  const baseName =
    name && name.trim()
      ? path.basename(name.trim())
      : generateName(config.extension);

  const videoName = baseName.endsWith(`.${config.extension}`) ?
    baseName : `${baseName}.${config.extension}`
  let outputPath = path.join(output, videoName);

  const duration = end - start

  const overide = typeof options?.overwrite === "boolean" && !options.overwrite ? "-n" : "-y"
  const terminalArgs: Array<string> = [
    overide,
    "-ss", start.toFixed(3),
    "-i",
    input,
    "-t", duration.toFixed(3),
    "-map", "0:v?",
    "-map", "0:a?",
  ];

  if (options?.copy) {
    terminalArgs.push("-c", "copy", "-avoid_negative_ts", "make_zero");
  } else {
    terminalArgs.push(
      "-c:v", config.videoCodec, ...(config.videoArgs ?? []),
      "-c:a", config.audioCodec, ...(config.audioArgs ?? [])
    );
  }


  terminalArgs.push(
    ...(config.outputArgs ?? []), "-f", config.ffmpegFormat,
    "-progress", "pipe:1", "-nostats", outputPath
  );

  return terminalArgs;
};
