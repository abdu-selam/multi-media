import type {
  VideoInterface,
  VideoMetaData,
  AudioMetaData,
  FileMetaData,
  FormatMetaData,
  MetaData,
  VideoMimeTypes,
  AudioMimeTypes,
  VideoOption,
  VideoSplitOption,
  VideoTrimOption,
  CommandOptions,
} from "../../types/video.types.js";
import {
  conversionCommand,
  formatDataCommand,
  metaDataCommand,
  splitCommand,
  toAudioCommand,
  trimCommand,
} from "../../commands/execute.js";
import {
  audioMetaDataPreparer,
  fileMetaDataPreparer,
  formatMetaDataPreparer,
  metaDataPreparer,
  videoMetaDataPreparer,
} from "../../services/metadata.service.js";
import {
  checkDestination,
  checkSeconds,
  isValidVideo,
  isVideo as isVideoHelper,
} from "../../commands/checking.js";
import { InvalidPath, InvalidSecond } from "../../errors/index.js";
import version from "../../version.js";
import type { FFprobePrintResult } from "../../types/stream.types.js";

export class Video implements VideoInterface {
  static readonly version = version;
  #excutePath = {
    ffmpeg: "ffmpeg",
    ffprobe: "ffprobe",
  };

  constructor(
    public input: string,
    excutePath: CommandOptions = {
      ffmpeg: "ffmpeg",
      ffprobe: "ffprobe",
    },
  ) {
    if (typeof input !== "string" || !input) {
      throw new InvalidPath({ given: input });
    }

    if (typeof excutePath?.ffmpeg === "string" && excutePath.ffmpeg) {
      this.#excutePath.ffmpeg = excutePath.ffmpeg;
    }

    if (typeof excutePath?.ffprobe === "string" && excutePath.ffprobe) {
      this.#excutePath.ffprobe = excutePath.ffprobe;
    }
  }

  get excutePath(): CommandOptions {
    return structuredClone(this.#excutePath);
  }

  async #preMeta(): Promise<FFprobePrintResult> {
    const input = await isValidVideo(this.input, this.#excutePath.ffprobe);
    const data = await metaDataCommand(input, this.#excutePath.ffprobe);

    return data;
  }

  async videoMeta(): Promise<VideoMetaData> {
    const data = await this.#preMeta();
    const metaData = videoMetaDataPreparer(data);

    return metaData;
  }

  async audioMeta(): Promise<AudioMetaData> {
    const data = await this.#preMeta();
    const metaData = audioMetaDataPreparer(data);

    return metaData;
  }

  async fileMeta(): Promise<FileMetaData> {
    const input = await isValidVideo(this.input, this.#excutePath.ffprobe);
    const data = await fileMetaDataPreparer(input);

    return data;
  }

  async formatMeta(): Promise<FormatMetaData> {
    const input = await isValidVideo(this.input, this.#excutePath.ffprobe);
    const data = await formatDataCommand(input, this.#excutePath.ffprobe);

    const metaData = formatMetaDataPreparer(data);

    return metaData;
  }

  async meta(): Promise<MetaData> {
    const data = await this.#preMeta();
    const metaData = await metaDataPreparer(data, this.input);

    return metaData;
  }

  static async meta(
    path: string,
    ffprobeExcPath: string = "ffprobe",
  ): Promise<MetaData> {
    const meta = await new this(path, { ffprobe: ffprobeExcPath }).meta();

    return meta;
  }

  async #meta(input: string): Promise<MetaData> {
    const data = await metaDataCommand(input, this.#excutePath.ffprobe);

    const metaData = await metaDataPreparer(data, input);

    return metaData;
  }

  // basic file operations
  async isVideo(): Promise<boolean> {
    const result = await isVideoHelper(this.input, this.#excutePath.ffprobe);
    return result;
  }

  // static basic file operations
  static async isVideo(
    path: string,
    ffprobeExcPath: string = "ffprobe",
  ): Promise<boolean> {
    const result = await isVideoHelper(path, ffprobeExcPath);
    return result;
  }

  async toMime(
    type: VideoMimeTypes,
    destination: string,
    options?: VideoOption,
  ): Promise<string> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );

    const { video } = await this.#meta(input);
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration,
      });
    }

    const result = await conversionCommand(
      input,
      destination,
      type,
      video.duration,
      this.#excutePath.ffmpeg,
      options,
    );

    return result;
  }

  async toAudio(
    type: AudioMimeTypes,
    destination: string,
    options?: VideoOption,
  ): Promise<string> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );

    const { video } = await this.#meta(input);

    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration,
      });
    }

    const result = await toAudioCommand(
      input,
      destination,
      type,
      video.duration,
      this.#excutePath.ffmpeg,
      options,
    );

    return result;
  }

  // trimming the video
  async trim(
    start: number,
    end: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );
    const { video } = await this.#meta(input);

    const seconds = checkSeconds(start, end, video.duration);

    const result = await trimCommand(
      input,
      destination,
      seconds.end - seconds.start,
      seconds.start,
      seconds.end,
      this.#excutePath.ffmpeg,
      options?.onProgress,
      options,
      options?.name,
    );

    return result;
  }

  async trimStart(
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );

    const { video } = await this.#meta(input);
    const { start, end } = checkSeconds(second, video.duration, video.duration);

    const result = await trimCommand(
      input,
      destination,
      end - start,
      start,
      end,
      this.#excutePath.ffmpeg,
      options?.onProgress,
      options,
      options?.name,
    );

    return result;
  }

  async trimEnd(
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );

    const { video } = await this.#meta(input);
    const { start, end } = checkSeconds(0, second, video.duration);

    const result = await trimCommand(
      input,
      destination,
      end - start,
      start,
      end,
      this.#excutePath.ffmpeg,
      options?.onProgress,
      options,
      options?.name,
    );

    return result;
  }

  async split(
    second: number,
    destination: string,
    options?: VideoSplitOption,
  ): Promise<Array<string>> {
    const input = await checkDestination(
      destination,
      this.input,
      this.#excutePath.ffprobe,
      this.#excutePath.ffmpeg,
      options?.mkdir,
    );

    const { video } = await this.#meta(input);
    const { start, duration } = checkSeconds(
      second,
      video.duration,
      video.duration,
    );

    const results = await splitCommand(
      input,
      destination,
      duration,
      start,
      this.#excutePath.ffmpeg,
      options?.onProgressV1,
      options?.onProgressV2,
      options,
    );

    return results;
  }
}
