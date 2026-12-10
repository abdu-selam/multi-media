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

  const formatMeta: FormatMetaData = {
    name: "",
    longName: "",
    duration: undefined,
    bitrate: undefined,
  }

  if (format) {
    formatMeta.name = format.format_name
    formatMeta.longName = format.format_long_name
    formatMeta.duration = isNumber(format.duration) ? Number(format.duration) : undefined
    formatMeta.bitrate = isNumber(format.bit_rate) ? Number(format.bit_rate) : undefined
  }

  return formatMeta;
};

export const videoMetaDataPreparer = (
  data: Record<string, any>,
): VideoMetaData => {
  const { streams, format } = data;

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

  if (!streams) {
    return videoMeta
  }

  const video = streams.find(
    (stream: Record<string, string | number>) => stream.codec_type === "video",
  );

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
  const audioMeta: AudioMetaData = {
    codecName: "",
    codecLongName: "",
    sampleRate: 0,
    channels: 0,
    bitrate: undefined,
    duration: undefined,
  };

  if (!streams) {
    return audioMeta
  }

  const audio = streams.find(
    (stream: Record<string, string | number>) => stream.codec_type === "audio",
  );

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
