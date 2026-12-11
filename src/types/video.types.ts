export interface VideoInterface {
  input: string;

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

export type onProgress = (
  progressData: FFmpegProgressData,
) => void;

export type VideoOption = {
  onProgress?: onProgress;
  name?: string;
  overide?: boolean
};

export type VideoTrimOption = {
  onProgress?: onProgress;
  copy?: boolean;
  name?: string;
  overide?: boolean
};

export type VideoSplitOption = {
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
  overide?: boolean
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
  name?: string;
  longName?: string;
  duration?: number | undefined;
  bitrate?: number | undefined;
}

export interface VideoMetaData {
  codecName?: string;
  codecLongName?: string;
  width?: number;
  height?: number;
  frameRate?: string;
  bitrate?: number | undefined;
  aspectRatio?: string | undefined;
  duration?: number;
}

export interface AudioMetaData {
  codecName?: string;
  codecLongName?: string;
  sampleRate?: number;
  channels?: number;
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
}

export type ProbeStream = {
  codec_type?: string;
  codec_name?: string;
  disposition?: { attached_pic?: number };
};