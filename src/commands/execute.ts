import {
  audioConvertArgs,
  trimVideoArgs,
  videoConvertArgs,
} from "../services/args.service.js";
import { FFmpegError, FFprobeNotFound, SplitFFmpegError } from "../errors/video.error.js";
import type {
  AudioMimeTypes,
  onProgress,
  VideoMimeTypes,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
} from "../types/video.types.js";
import { ensureTool } from "../utils/cacheTools.js";
import { deleteFile } from "../utils/fileHelper.js";
import { runConverter, runTerminal } from "./terminal.js";
import type { FFprobePrintResult, FormatInfo, VideoCheckResult } from "../types/stream.types.js";

export const isVideoCommand = async (path: string): Promise<boolean> => {
  await ensureTool("ffprobe", FFprobeNotFound)

  let stdout: string
  try {
    const result = await runTerminal("ffprobe", [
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

    stdout = result.stdout
  } catch (error: any) {
    if (error.killed || error.signal) throw error;

    if (/Invalid data found|moov atom not found/i.test(error.stderr ?? "")) {
      return false;
    }
    throw error;
  }

  let data: VideoCheckResult;
  try {
    data = JSON.parse(stdout);
  } catch {
    throw new Error("ffprobe returned invalid JSON");
  }

  const imageFormats = new Set([
    "webp", "gif", "apng", "image2", "ico",
    "png_pipe", "jpeg_pipe", "webp_pipe", "bmp_pipe",
    "tiff_pipe", "svg_pipe", "jpegxl_pipe",
  ]);

  const formats: string[] = data.format?.format_name?.split(",") ?? [];

  if (formats.some((format) => imageFormats.has(format)))
    return false;


  return (
    data.streams?.some(
      (stream) =>
        stream.codec_type === "video" && stream.disposition?.attached_pic !== 1,
    ) ?? false
  );
};

export const metaDataCommand = async (
  path: string,
): Promise<FFprobePrintResult> => {
  const { stdout } = await runTerminal("ffprobe", [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_format",
    "-show_streams",
    path,
  ]);

  const metadata: FFprobePrintResult = JSON.parse(stdout);

  return {
    ...metadata,
  };
};

export const formatDataCommand = async (
  path: string,
): Promise<{ format: FormatInfo }> => {
  const { stdout } = await runTerminal("ffprobe", [
    "-v",
    "quiet",
    "-print_format",
    "json",
    "-show_format",
    path,
  ]);

  const metadata: { format: FormatInfo } = JSON.parse(stdout);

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

    const errors: unknown[] = failed.map(f => f.reason)

    throw new SplitFFmpegError(`Error on splitting video \`${input}\``, errors)
  }

  return succeeded.map(s => s.value);

};
