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
import { runConverter, runTerminal } from "../utils/terminalHelper.js";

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
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = videoConvertArgs(input, output, mime);

  await runConverter(args, duration, onProgress);
};

export const toAudioCommand = async (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  duration: number,
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = audioConvertArgs(input, output, mime);

  await runConverter(args, duration, onProgress);
};

export const trimCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  end: number,
  onProgress?: onProgress,
): Promise<void> => {
  const args: Array<string> = await trimVideoArgs(input, output, start, end);

  await runConverter(args, duration, onProgress);
};

export const splitCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  onProgressV1?: onProgress,
  onProgressV2?: onProgress,
): Promise<void> => {
  const argsStart: Array<string> = await trimVideoArgs(input, output, 0, start);
  const argsEnd: Array<string> = await trimVideoArgs(
    input,
    output,
    start,
    duration,
  );

  const results = await Promise.all([
    runConverter(argsStart, start, onProgressV1),
    runConverter(argsEnd, duration - start, onProgressV2),
  ]);
};
