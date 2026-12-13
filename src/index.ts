export {
  isVideo,
  trimVideo,
  splitVideo,
  videoToAudio,
  videoToMime,
  Video,
  videoMeta
} from "./core/index.js";
export { default as version } from "./version.js"
export type {
  CommandOptions,
  onProgress,
  VideoOption,
  VideoExtendedOption,
  VideoTrimOption,
  VideoTrimExtendedOption,
  VideoSplitOption,
  VideoSplitExtendedOption,
  FileMetaData,
  FormatMetaData,
  VideoMetaData,
  AudioMetaData,
  MetaData,
  VideoFormatConfig,
  VideoMimeTypes,
  AudioMimeTypes,
  FFmpegProgressData,
  AudioFormatConfig,
} from "./types/video.types.js";
