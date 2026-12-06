import {
  audioConvertArgs,
  trimVideoArgs,
  videoConvertArgs,
} from "../data/mimeTypes.js";
import type {
  AudioMimeTypes,
  onProgress,
  VideoMimeTypes,
} from "../types/video.types.js";
import { formattedSize, formattedTime } from "../utils/helper.js";
import { colors, runConverter, runTerminal } from "../utils/terminalHelper.js";

export const metaDataCommand = async (
  path: string,
): Promise<object | never> => {
  const { stdout } = await runTerminal("ffprobe", [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_format",
    "-show_streams",
    path,
  ]);

  const metadata = JSON.parse(stdout);

  return {
    ...metadata,
  };
};

export const formatDataCommand = async (
  path: string,
): Promise<object | never> => {
  const { stdout } = await runTerminal("ffprobe", [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_format",
    path,
  ]);

  const metadata = JSON.parse(stdout);

  return {
    ...metadata,
  };
};

export const streamDataCommand = async (
  path: string,
): Promise<object | never> => {
  const { stdout } = await runTerminal("ffprobe", [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_streams",
    path,
  ]);

  const metadata = JSON.parse(stdout);

  return {
    ...metadata,
  };
};

export const conversionCommand = async (
  input: string,
  output: string,
  mime: VideoMimeTypes,
  duration: number,
  size: number,
  input_mime: string,
  logs: boolean = false,
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = videoConvertArgs(input, output, mime);

  const startingLog =
    `${colors.green}multi-media processing video\n\n` +
    `${colors.gray}changing mime from ${colors.red}${input_mime} to ${colors.red}.${mime}\n\n` +
    `${colors.reset}original video duration ${formattedTime(duration)}\n` +
    `original video size ${formattedSize(size)}\n\n`;

  if (logs) {
    process.stdout.write(startingLog);
  }

  await runConverter(args, duration, logs, onProgress);
};

export const toAudioCommand = async (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  duration: number,
  size: number,
  input_mime: string,
  logs: boolean = false,
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = audioConvertArgs(input, output, mime);

  const startingLog =
    `${colors.green}multi-media processing video to audio\n\n` +
    `${colors.gray}changing video from ${colors.red}${input_mime} to ${colors.red}.${mime}\n\n` +
    `${colors.reset}original video duration ${formattedTime(duration)}\n` +
    `original video size ${formattedSize(size)}\n\n`;

  if (logs) {
    process.stdout.write(startingLog);
  }

  await runConverter(args, duration, logs, onProgress);
};

export const trimCommand = async (
  input: string,
  output: string,
  duration: number,
  size: number,
  start: number,
  end: number,
  logs: boolean = false,
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = await trimVideoArgs(input, output, start, end);

  const startingLog =
    `${colors.green}multi-media processing video trim\n\n` +
    `${colors.gray}Trimming video from ${colors.red}${formattedTime(start)} to ${colors.red}${formattedTime(end)}\n\n` +
    `${colors.reset}original video duration ${formattedTime(duration)}\n` +
    `original video size ${formattedSize(size)}\n\n`;

  if (logs) {
    process.stdout.write(startingLog);
  }

  await runConverter(args, duration, logs, onProgress);
};

export const splitCommand = async (
  input: string,
  output: string,
  duration: number,
  size: number,
  start: number,
  logs: boolean = false,
  onProgress?: onProgress,
): Promise<void> => {

  const argsStart: Array<string> = await trimVideoArgs(input, output, 0, start);
  const argsEnd: Array<string> = await trimVideoArgs(
    input,
    output,
    start,
    duration,
  );

  const startingLog =
    `${colors.green}multi-media processing video split\n\n` +
    `${colors.gray}Splitting video at ${colors.red}${formattedTime(start)}\n\n` +
    `${colors.reset}original video duration ${formattedTime(duration)}\n` +
    `original video size ${formattedSize(size)}\n\n`;

  if (logs) {
    process.stdout.write(startingLog);
  }

  const results = await Promise.all([
    runConverter(argsStart, duration, logs, onProgress, false),
    runConverter(argsEnd, duration, logs, onProgress, false),
  ]);

  const postProcess =
    `\n${colors.green}Conversion finished successfully\n\n` +
    `${colors.gray}paths:${colors.reset}\n` +
    `    - ${results[0]}\n` +
    `    - ${results[1]}${colors.reset}`;

  if (logs) {
    process.stdout.write(postProcess);
  }
};
