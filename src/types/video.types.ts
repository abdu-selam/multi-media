export interface VideoInterface {
  input: string;
  excutePath: CommandOptions

  videoMeta: () => Promise<VideoMetaData>;
  audioMeta: () => Promise<AudioMetaData>;
  fileMeta: () => Promise<FileMetaData>;
  formatMeta: () => Promise<FormatMetaData>;

  meta: () => Promise<MetaData>;

  isVideo: () => Promise<boolean>;

  toMime: (
    type: VideoMimeTypes,
    destination: string,
    options?: VideoOption,
  ) => Promise<string>;

  toAudio: (
    type: AudioMimeTypes,
    destination: string,
    options?: VideoOption,
  ) => Promise<string>;

  trim: (
    start: number,
    end: number,
    destination: string,
    options?: VideoTrimOption,
  ) => Promise<string>;

  trimStart: (
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ) => Promise<string>;

  trimEnd: (
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ) => Promise<string>;

  split: (
    second: number,
    destination: string,
    options?: VideoSplitOption,
  ) => Promise<Array<string>>;
}

export type CommandOptions = {
  ffmpeg?: string,
  ffprobe?: string
}

export type onProgress = (
  progressData: FFmpegProgressData,
) => void;

interface VideoBaseOptions {
  overwrite?: boolean
  mkdir?: boolean
  timeout?: number
  signal?: AbortSignal
}

export interface VideoOption extends VideoBaseOptions {
  onProgress?: onProgress;
  name?: string;
};

export interface VideoExtendedOption extends VideoOption {
  excutePath?: CommandOptions
}

export interface VideoTrimOption extends VideoOption {
  copy?: boolean;
};

export interface VideoTrimExtendedOption extends VideoTrimOption {
  excutePath?: CommandOptions
}

export interface VideoSplitOption extends VideoBaseOptions {
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
};

export interface VideoSplitExtendedOption extends VideoSplitOption {
  excutePath?: CommandOptions
}

export type TerminalOption = VideoOption | VideoTrimOption | VideoSplitOption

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
  name?: string;
  longName?: string | undefined;
  duration?: number | undefined;
  bitrate?: number | undefined;
}

export interface VideoMetaData {
  codecName?: string;
  codecLongName?: string;
  width?: number | undefined;
  height?: number | undefined;
  frameRate?: string;
  bitrate?: number | undefined;
  aspectRatio?: string | undefined;
  duration?: number | undefined;
}

export interface AudioMetaData {
  codecName?: string;
  codecLongName?: string;
  sampleRate?: number | undefined;
  channels?: number | undefined;
  bitrate?: number | undefined;
  duration?: number | undefined;
}

export interface MetaData {
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  tags: Record<string, string>;
  file: FileMetaData;
}

export interface VideoFormatConfig {
  extension: string;
  mimeType: string;
  ffmpegFormat: string;
  videoCodec: string;
  audioCodec: string;
  videoArgs?: string[];
  audioArgs?: string[];
  outputArgs?: string[];
}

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
  duration?: number,
  progress?: number
}

export type Tool = {
  type: "ffmpeg" | "ffprobe",
  tool: string
};