import { Video } from "./core/index.js";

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
export default Video;
export type {
  FileMetaData,
  VideoMetaData,
  AudioMetaData,
  FormatMetaData,
  MetaData,
  VideoFormatConfig,
  VideoMimeTypes,
  AudioMimeTypes,
  AudioFormatConfig,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
  onProgress,
  FFmpegProgressData
} from "./types/video.types.js";
