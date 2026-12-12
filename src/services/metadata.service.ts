import type {
  AudioMetaData,
  FileMetaData,
  FormatMetaData,
  MetaData,
  VideoMetaData,
} from "../types/video.types.js";
import { stat } from "node:fs/promises";
import nodePath from "node:path";
import { isNumber } from "../utils/validators.js";
import type { FFprobePrintResult, FormatInfo } from "../types/stream.types.js";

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
      duration: isNumber(format.duration) ? Number(format.duration) : undefined,
      bitrate: isNumber(format.bit_rate) ? Number(format.bit_rate) : undefined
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

  const videoMeta: VideoMetaData = {};

  if (!!video) {
    video.codec_name && (videoMeta.codecName = video.codec_name);
    video.codec_long_name && (videoMeta.codecLongName = video.codec_long_name);
    videoMeta.width = Number(video.width);
    videoMeta.height = Number(video.height);
    videoMeta.frameRate = video.avg_frame_rate;
    isNumber(video.bit_rate) && (videoMeta.bitrate = Number(video.bit_rate))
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
  data: FFprobePrintResult,
): AudioMetaData => {
  const { streams } = data;

  if (!streams)
    return {}


  const audio = streams.find(
    (stream) => stream.codec_type === "audio",
  );

  const audioMeta: AudioMetaData = {};
  if (!!audio) {
    audio.codec_name && (audioMeta.codecName = audio.codec_name);
    audio.codec_long_name && (audioMeta.codecLongName = audio.codec_long_name);
    audioMeta.sampleRate = Number(audio.sample_rate);
    audioMeta.channels = Number(audio.channels);

    audioMeta.bitrate = Number(audio.bit_rate)
    if (!Number.isFinite(audioMeta.bitrate) || audioMeta.bitrate <= 0) {
      const formatDuration = Number(audio.bit_rate);
      audioMeta.bitrate = Number.isFinite(formatDuration) ? formatDuration : 0;
    }

    audioMeta.duration = Number(audio.duration)
    if (!Number.isFinite(audioMeta.duration) || audioMeta.duration <= 0) {
      const formatDuration = Number(audio.duration);
      audioMeta.duration = Number.isFinite(formatDuration) ? formatDuration : 0;
    }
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
