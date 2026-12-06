export interface VideoInterface {
  input: string;

  videoMeta: () => Promise<VideoMetaData>;
  audioMeta: () => Promise<AudioMetaData>;
  fileMeta: () => Promise<FileMetaData>;
  formatMeta: () => Promise<FormatMetaData>;

  meta: () => Promise<MetaData>;

  rename: (name: string) => Promise<void>;
  move: (to: string) => Promise<void>;
  copy: (to: string) => Promise<void>;
  delete: () => Promise<void>;

  toMime: (
    type: VideoMimeTypes,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;

  toAudio: (
    type: AudioMimeTypes,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;

  trim: (
    startSecond: number,
    endSecond: number,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;

  trimStart: (
    second: number,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;

  trimEnd: (
    second: number,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;

  split: (
    second: number,
    destination: string,
    options?: VideoBasicOption,
  ) => Promise<void>;
}

export type onProgres = (
  progressData: Record<string, string | number | undefined>,
) => void;

export type VideoBasicOption = {
  logs: boolean;
  onProgres: onProgres;
};

export interface FileMetaData {
  filename: string;
  path: string;
  folder: string;
  extension: string;
  size: number;
  createdAt: Date;
  updatedAt: Date;
  lastAccessTime: Date;
}

export interface FormatMetaData {
  name: string;
  longName: string;
  duration: number | undefined;
  bitrate: number | undefined;
}

export interface VideoMetaData {
  codecName: string;
  codecLongName: string;
  width: number;
  height: number;
  frameRate: string;
  bitrate: number | undefined;
  aspectRatio: string | undefined;
  duration: number;
}

export interface AudioMetaData {
  codecName: string;
  codecLongName: string;
  sampleRate: number;
  channels: number;
  bitrate: number | undefined;
  duration: number | undefined;
}

export interface MetaData {
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  tags: Record<string, string>;
  file: FileMetaData;
}

export type VideoFormatConfig = {
  extension: VideoMimeTypes;
  mimeType: string;
  ffmpegFormat: string;
  videoCodec: string;
  audioCodec: string;
};

export type VideoMimeTypes =
  | "mp4"
  | "mkv"
  | "webm"
  | "avi"
  | "mov"
  | "mpeg"
  | "ogv"
  | "flv"
  | "m4v"
  | "3gp";

export type AudioMimeTypes = "mp3" | "m4a" | "wav" | "flac" | "ogg" | "aiff";

export type AudioFormatConfig = {
  extension: AudioMimeTypes;
  codec: string;
  bitrate?: string;
  sampleRate: number;
  channels: number;
};

export type ErrorTypes =
  | "notvideo"
  | "ffprone"
  | "ffprobe"
  | "ffmpeg"
  | "path"
  | "second"
  | "limit"
  | "mime"
  | "limitSecond"
  | "nopath";

export interface FFmpegProgressData {
  frame?: number | undefined;
  fps?: number | undefined;
  bitrate?: string | undefined;
  size?: number | undefined;
  time: number;
  speed?: string | undefined;
  status: "continue" | "end";
}