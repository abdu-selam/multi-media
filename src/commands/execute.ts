import {
  audioConvertArgs,
  trimVideoArgs,
  videoConvertArgs,
} from "../services/args.service.js";
import { FFprobeNotFound, SplitFFmpegError } from "../errors/index.js";
import type {
  AudioMimeTypes,
  onProgress,
  VideoMimeTypes,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
} from "../types/video.types.js";
import { ensureTool } from "../utils/cacheTools.js";
import { runConverter, runTerminal } from "./terminal.js";
import type {
  FFprobePrintResult,
  FormatInfo,
  VideoCheckResult,
} from "../types/stream.types.js";
import { deleteFile } from "../utils/fileHelper.js";

export const isVideoCommand = async (
  path: string,
  ffprobe: string,
): Promise<boolean> => {
  await ensureTool({ type: "ffprobe", tool: ffprobe }, FFprobeNotFound);

  let stdout: string;
  try {
    const result = await runTerminal(ffprobe, [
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

    stdout = result.stdout;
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
    "webp",
    "gif",
    "apng",
    "image2",
    "ico",
    "png_pipe",
    "jpeg_pipe",
    "webp_pipe",
    "bmp_pipe",
    "tiff_pipe",
    "svg_pipe",
    "jpegxl_pipe",
  ]);

  const formats: string[] = data.format?.format_name?.split(",") ?? [];

  if (formats.some((format) => imageFormats.has(format))) return false;

  return (
    data.streams?.some(
      (stream) =>
        stream.codec_type === "video" && stream.disposition?.attached_pic !== 1,
    ) ?? false
  );
};

export const metaDataCommand = async (
  path: string,
  ffprobeExcPath: string,
): Promise<FFprobePrintResult> => {
  const { stdout } = await runTerminal(ffprobeExcPath, [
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
  ffprobeExcPath: string,
): Promise<{ format: FormatInfo }> => {
  const { stdout } = await runTerminal(ffprobeExcPath, [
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
  ffmpegPath: string,
  options?: VideoOption,
): Promise<string> => {
  const args: Array<string> = await videoConvertArgs(
    input,
    output,
    mime,
    options,
  );
  const result = await runConverter(
    args,
    duration,
    ffmpegPath,
    options?.onProgress,
    options,
  );

  return result;
};

export const toAudioCommand = async (
  input: string,
  output: string,
  mime: AudioMimeTypes,
  duration: number,
  ffmpegPath: string,
  options?: VideoOption,
): Promise<string> => {
  const args: Array<string> = await audioConvertArgs(
    input,
    output,
    mime,
    options,
  );
  const result = await runConverter(
    args,
    duration,
    ffmpegPath,
    options?.onProgress,
    options,
  );

  return result;
};

export const trimCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  end: number,
  ffmpegPath: string,
  onProgress?: onProgress,
  options?: VideoTrimOption | VideoSplitOption,
  name?: string,
): Promise<string> => {
  const args: Array<string> = await trimVideoArgs(
    input,
    output,
    start,
    end,
    options,
    name,
  );
  const result = await runConverter(
    args,
    duration,
    ffmpegPath,
    onProgress,
    options,
  );

  return result;
};

export const splitCommand = async (
  input: string,
  output: string,
  duration: number,
  start: number,
  ffmpegPath: string,
  onProgressV1?: onProgress,
  onProgressV2?: onProgress,
  options?: VideoSplitOption,
): Promise<Array<string>> => {
  const argsStart: Array<string> = await trimVideoArgs(
    input,
    output,
    0,
    start,
    options,
    options?.nameV1,
  );
  const argsEnd: Array<string> = await trimVideoArgs(
    input,
    output,
    start,
    duration,
    options,
    options?.nameV2,
  );

  const results = await Promise.allSettled([
    runConverter(argsStart, start, ffmpegPath, onProgressV1, options),
    runConverter(argsEnd, duration - start, ffmpegPath, onProgressV2, options),
  ]);

  const succeeded = results.filter((r) => r.status === "fulfilled");
  const failed = results.filter((r) => r.status === "rejected");

  if (failed.length > 0) {
    await Promise.allSettled(succeeded.map((s) => deleteFile(s.value)));
    const errors: unknown[] = failed.map((f) => f.reason);

    throw new SplitFFmpegError(`Error on splitting video \`${input}\``, errors);
  }

  return succeeded.map((s) => s.value);
};
