import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import type {
  AudioMetaData,
  FileMetaData,
  FormatMetaData,
  MetaData,
  onProgress,
  VideoMetaData,
} from "../types/video.types.js";
import { stat } from "node:fs/promises";
import nodePath from "node:path";
import {
  FFmpegProgressParser,
  formattedSize,
  formattedTime,
  raiseError,
} from "./helper.js";
import { FFmpegError } from "../errors/video.error.js";
import { isNumber } from "./validators.js";

export const runTerminal = promisify(execFile);

export const colors: Record<string, string> = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  gray: "\x1b[90m",
  red: "\x1b[31m",
};

export const runConverter = (
  args: Array<string>,
  duration: number,
  logs: boolean = false,
  onProgress?: onProgress,
  finalReport: boolean = true,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", args);

    let err = "";

    const parser = new FFmpegProgressParser((data) => {
      const progress =
        duration > 0 ? Math.min(1, Math.max(0, data.time / duration)) : 0;

      const progressData = {
        ...data,
        size: data.size ?? 0,
        duration,
        progress,
      };

      onProgress?.(progressData);

      if (!logs) return;

      const percentage = Number((progress * 100).toFixed(2));

      let terminalOutput =
        `${colors.green}${percentage >= 100 ? 100.0 : percentage}%${colors.reset}    ` +
        `${colors.gray}${formattedSize(progressData.size)}    ` +
        `${colors.gray}${formattedTime(progressData.time)} / ` +
        `${colors.red}${formattedTime(duration)}    ` +
        `speed=${progressData.speed}${colors.reset}`;

      const terminalWidth = process.stdout.columns || 80;

      if (terminalOutput.length >= terminalWidth) {
        terminalOutput = terminalOutput.slice(0, terminalWidth - 1);
      }

      process.stdout.write(`\x1b[2K\r${terminalOutput}`);

      if (data.status === "end") {
        process.stdout.write("\n");
      }
    });

    ffmpeg.stdout.on("data", (data: Buffer) => {
      parser.push(data.toString("utf8"));
    });

    ffmpeg.stderr.on("data", (chunk: Buffer) => {
      err += chunk.toString();

      if (err.length > 50_000) {
        err = err.slice(-50_000);
      }
    });

    ffmpeg.on("close", (code) => {
      if (code === 0) {
        const postProcess =
          `\n${colors.green}Conversion finished successfully\n\n` +
          `${colors.gray}path:${colors.reset}\n` +
          `    - ${args[args.length - 1]}${colors.reset}`;

        if (finalReport) {
          if (logs) {
            process.stdout.write(postProcess);
          }
          resolve(postProcess);
        } else {
          if (logs) {
            process.stdout.write("\n");
          }
          resolve(`${args[args.length - 1]}`);
        }
      } else {
        reject(new FFmpegError(`FFmpeg exited with code ${code}.\n${err}`));
      }
    });

    ffmpeg.on("error", (error) => {
      reject(error);
    });
  });
};

export const metaDataPreparer = async (
  data: Record<string, any>,
  path: string,
): Promise<MetaData> => {
  const { format } = data;

  const videoMeta: VideoMetaData = videoMetaDataPreparer(data);

  const audioMeta: AudioMetaData = audioMetaDataPreparer(data);

  const formatData: FormatMetaData = formatMetaDataPreparer(data);
  const fileData: FileMetaData = await fileMetaDataPreparer(path);

  return {
    format: formatData,
    video: videoMeta,
    audio: audioMeta,
    tags: format.tags ?? {},
    file: fileData,
  };
};

export const formatMetaDataPreparer = (
  data: Record<string, any>,
): FormatMetaData => {
  const { format } = data;

  return {
    name: format.format_name,
    longName: format.format_long_name,
    duration: isNumber(format.duration) ? Number(format.duration) : undefined,
    bitrate: isNumber(format.bit_rate) ? Number(format.bit_rate) : undefined,
  };
};

export const videoMetaDataPreparer = (
  data: Record<string, any>,
): VideoMetaData => {
  const { streams, format } = data;

  const video = streams.find(
    (stream: Record<string, string | number>) => stream.codec_type === "video",
  );

  const videoMeta: VideoMetaData = {
    codecName: "",
    codecLongName: "",
    width: 0,
    height: 0,
    frameRate: "",
    bitrate: undefined,
    aspectRatio: undefined,
    duration: 0,
  };

  if (!!video) {
    videoMeta.codecName = video.codec_name;
    videoMeta.codecLongName = video.codec_long_name;
    videoMeta.width = Number(video.width);
    videoMeta.height = Number(video.height);
    videoMeta.frameRate = video.avg_frame_rate;
    videoMeta.bitrate = video.bit_rate
      ? Number(video.bit_rate)
      : video.bit_rate;
    videoMeta.aspectRatio = video.display_aspect_ratio;
    videoMeta.duration = Number(video.duration);

    if (!Number.isFinite(videoMeta.duration) || videoMeta.duration <= 0) {
      const formatDuration = Number(format.duration);
      videoMeta.duration = Number.isFinite(formatDuration) ? formatDuration : 0;
    }
  }

  return videoMeta;
};

export const audioMetaDataPreparer = (
  data: Record<string, any>,
): AudioMetaData => {
  const { streams } = data;

  const audio = streams.find(
    (stream: Record<string, string | number>) => stream.codec_type === "audio",
  );

  const audioMeta: AudioMetaData = {
    codecName: "",
    codecLongName: "",
    sampleRate: 0,
    channels: 0,
    bitrate: undefined,
    duration: undefined,
  };

  if (!!audio) {
    audioMeta.codecName = audio.codec_name;
    audioMeta.codecLongName = audio.codec_long_name;
    audioMeta.sampleRate = Number(audio.sample_rate);
    audioMeta.channels = Number(audio.channels);
    audioMeta.bitrate = audio.bit_rate
      ? Number(audio.bit_rate)
      : audio.bit_rate;
    audioMeta.duration = audio.duration
      ? Number(audio.duration)
      : audio.duration;
  }

  return {
    ...audioMeta,
  };
};

export const fileMetaDataPreparer = async (
  path: string,
): Promise<FileMetaData> => {
  const fileStat = await stat(path);

  return {
    filename: nodePath.basename(path),
    path,
    folder: nodePath.dirname(path),
    extension: nodePath.extname(path),
    size: fileStat.size,
    createdAt: new Date(fileStat.birthtime),
    updatedAt: new Date(fileStat.mtime),
    lastAccessTime: new Date(fileStat.atime),
  };
};
