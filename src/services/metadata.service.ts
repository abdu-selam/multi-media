import type {
  AudioMetaData,
  FileMetaData,
  FormatMetaData,
  MetaData,
  VideoMetaData,
} from "../types/video.types.js";
import { stat } from "node:fs/promises";
import nodePath from "node:path";
import type { FFprobePrintResult, FormatInfo } from "../types/stream.types.js";
import { toOptionalNumber } from "../utils/helper.js";

export const metaDataPreparer = async (
  data: FFprobePrintResult,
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
  data: { format: FormatInfo },
): FormatMetaData => {
  const { format } = data;

  if (format) {
    return {
      name: format.format_name,
      longName: format.format_long_name,
      duration: toOptionalNumber(format.duration),
      bitrate: toOptionalNumber(format.bit_rate)
    }
  }

  return {};
};

export const videoMetaDataPreparer = (
  data: FFprobePrintResult,
): VideoMetaData => {
  const { streams, format } = data;

  if (!streams)
    return {}


  const video = streams.find(
    (stream) => stream.codec_type === "video",
  );

  if (!video) {
    return {}
  }

  const videoMeta: VideoMetaData = {
    width: toOptionalNumber(video.width),
    height: toOptionalNumber(video.height),
    frameRate: video.avg_frame_rate,
    bitrate: toOptionalNumber(video.bit_rate),
    aspectRatio: video.display_aspect_ratio,
    duration: toOptionalNumber(video.duration)
  };

  video.codec_name && (videoMeta.codecName = video.codec_name);
  video.codec_long_name && (videoMeta.codecLongName = video.codec_long_name);

  if (!videoMeta.duration || videoMeta.duration <= 0) {
    videoMeta.duration = toOptionalNumber(format.duration)
  }

  return videoMeta;
};

export const audioMetaDataPreparer = (
  data: FFprobePrintResult,
): AudioMetaData => {
  const { streams, format } = data;

  if (!streams)
    return {}


  const audio = streams.find(
    (stream) => stream.codec_type === "audio",
  );

  if (!audio) {
    return {}
  }

  const audioMeta: AudioMetaData = {
    sampleRate: toOptionalNumber(audio.sample_rate),
    channels: toOptionalNumber(audio.channels),
    bitrate: toOptionalNumber(audio.bit_rate),
    duration: toOptionalNumber(audio.duration)
  };
  audio.codec_name && (audioMeta.codecName = audio.codec_name);
  audio.codec_long_name && (audioMeta.codecLongName = audio.codec_long_name);

  if (!audioMeta.duration || audioMeta.duration <= 0) {
    const formatDuration = Number(format.duration);
    audioMeta.duration = Number.isFinite(formatDuration) ? formatDuration : 0;
  }

  return audioMeta;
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
