import type {
  AudioMimeTypes,
  VideoOption,
  VideoMimeTypes,
  VideoSplitOption,
} from "../../types/video.types.js";
import { Video } from "./Video.js";

export const meta = (...args: Parameters<typeof Video.meta>) =>
  Video.meta(...args);

export const isVideo = (input: string): Promise<boolean> =>
  Video.isVideo(input);

export const videoToMime = (
  input: string,
  type: VideoMimeTypes,
  destination: string,
  options: VideoOption = {
    onProgress: () => {},
  },
): Promise<string> => {
  const video = new Video(input);

  return video.toMime(type, destination, options);
};

export const videoToAudio = (
  input: string,
  type: AudioMimeTypes,
  destination: string,
  options: VideoOption = {
    onProgress: () => {},
  },
): Promise<string> => {
  const video = new Video(input);

  return video.toAudio(type, destination, options);
};

export const trimVideo = (
  input: string,
  startSecond: number,
  endSecond: number,
  destination: string,
  options: VideoOption = {
    onProgress: () => {},
  },
): Promise<string> => {
  const video = new Video(input);

  return video.trim(startSecond, endSecond, destination, options);
};

export const splitVideo = (
  input: string,
  second: number,
  destination: string,
  options: VideoSplitOption = {
    onProgressV1: () => {},
    onProgressV2: () => {},
  },
): Promise<Array<string>> => {
  const video = new Video(input);

  return video.split(second, destination, options);
};
