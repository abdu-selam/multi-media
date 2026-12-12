import type {
  AudioMimeTypes,
  VideoMimeTypes,
  VideoExtendedOption,
  VideoTrimExtendedOption,
  VideoSplitExtendedOption,
} from "../../types/video.types.js";
import { Video } from "./Video.js";

export const meta = (...args: Parameters<typeof Video.meta>) =>
  Video.meta(...args);

export const isVideo = (input: string, ffprobeExcPath: string = "ffprobe"): Promise<boolean> =>
  Video.isVideo(input, ffprobeExcPath);

export const videoToMime = (
  input: string,
  type: VideoMimeTypes,
  destination: string,
  options?: VideoExtendedOption,
): Promise<string> => {
  const video = new Video(input, options?.excutePath);

  return video.toMime(type, destination, options);
};

export const videoToAudio = (
  input: string,
  type: AudioMimeTypes,
  destination: string,
  options?: VideoExtendedOption,
): Promise<string> => {
  const video = new Video(input, options?.excutePath);

  return video.toAudio(type, destination, options);
};

export const trimVideo = (
  input: string,
  startSecond: number,
  endSecond: number,
  destination: string,
  options?: VideoTrimExtendedOption,
): Promise<string> => {
  const video = new Video(input, options?.excutePath);

  return video.trim(startSecond, endSecond, destination, options);
};

export const splitVideo = (
  input: string,
  second: number,
  destination: string,
  options?: VideoSplitExtendedOption,
): Promise<Array<string>> => {
  const video = new Video(input, options?.excutePath);

  return video.split(second, destination, options);
};
