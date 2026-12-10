import {
  audioConvertArgs,
  trimVideoArgs,
  videoConvertArgs,
} from "../services/args.service.js";
import { FFmpegError, FFprobeNotFound, SplitFFmpegError } from "../errors/video.error.js";
import type {
  AudioMimeTypes,
  onProgress,
  ProbeStream,
  VideoMimeTypes,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
} from "../types/video.types.js";
import { ensureTool } from "../utils/cacheTools.js";
import { deleteFile } from "../utils/fileHelper.js";
import { runConverter, runTerminal } from "./terminal.js";

export const isVideoCommand = async (path: string): Promise<boolean> => {
  await ensureTool("ffprobe", FFprobeNotFound)


  try {
    const { stdout } = await runTerminal("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=format_name",
      "-show_entries",
      "stream=codec_type,codec_name:stream_disposition=attached_pic",
      "-of",
      "json",
      path,
    ]);

    const data = JSON.parse(stdout);

    const imageFormats = [
      "webp",
      "gif",
      "apng",
      "png_pipe",
      "jpeg_pipe",
      "webp_pipe",
      "image2",
    ];

    const formats = data.format?.format_name?.split(",") ?? [];

    if (formats.some((format: string) => imageFormats.includes(format))) {
      return false;
    }

    return (
      data.streams?.some(
        (stream: ProbeStream) =>
          stream.codec_type === "video" && stream.disposition?.attached_pic !== 1,
      ) ?? false
    );
  } catch (error) {
    return false;
  }
};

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

export const conversionCommand = async (
  input: string,
  output: string,
  mime: VideoMimeTypes,
  duration: number,
  options?: VideoOption
): Promise<string> => {
  const args: Array<string> = videoConvertArgs(input, output, mime, options);

  try {
    const result = await runConverter(args, duration, options?.onProgress);

    return result;
  } catch (error) {
    if (error instanceof FFmpegError) {
      const file = error.details?.path as string
      if (file) {
        await deleteFile(file)
      }
    }

    throw error
  }
};

export const toAudioCommand = async (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  duration: number,
  options?: VideoOption
): Promise<string> => {
  const args: Array<string> = audioConvertArgs(input, output, mime, options);

  try {
    const result = await runConverter(args, duration, options?.onProgress);

    return result;
  } catch (error) {
    if (error instanceof FFmpegError) {
      const file = error.details?.path as string
      if (file) {
        await deleteFile(file)
      }
    }

    throw error
  }
};

export const trimCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  end: number,
  onProgress?: onProgress,
  options?: VideoTrimOption | VideoSplitOption,
  name?: string
): Promise<string> => {
  const args: Array<string> = trimVideoArgs(
    input,
    output,
    start,
    end,
    options,
    name
  );

  try {
    const result = await runConverter(args, duration, onProgress);

    return result;
  } catch (error) {
    if (error instanceof FFmpegError) {
      const file = error.details?.path as string
      if (file) {
        await deleteFile(file)
      }
    }

    throw error
  }
};

export const splitCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  onProgressV1?: onProgress,
  onProgressV2?: onProgress,
  options?: VideoSplitOption,
): Promise<Array<string>> => {
  const argsStart: Array<string> = trimVideoArgs(
    input,
    output,
    0,
    start,
    options,
    options?.nameV1
  );
  const argsEnd: Array<string> = trimVideoArgs(
    input,
    output,
    start,
    duration,
    options,
    options?.nameV2
  );

  const results = await Promise.allSettled([
    runConverter(argsStart, start, onProgressV1),
    runConverter(argsEnd, duration - start, onProgressV2),
  ]);

  const succeeded = results.filter(r => r.status === "fulfilled")
  const failed = results.filter(r => r.status === "rejected")

  if (failed.length > 0) {
    await Promise.allSettled(
      succeeded.map(s => deleteFile(s.value))
    )

    const errors: FFmpegError[] = failed.map(f => f.reason)
    await Promise.allSettled(
      errors.map(e => deleteFile(e.details?.path as string))
    )

    throw new SplitFFmpegError(`Error on splitting video \`${input}\``, errors)
  }

  return succeeded.map(s => s.value);

};
