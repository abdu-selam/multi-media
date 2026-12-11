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
} from "../../types/video.types.js";
import {
  conversionCommand,
  formatDataCommand,
  isVideoCommand,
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
  isVideo as isVideoHelper,
} from "../../commands/checking.js";
import { isNumber } from "../../utils/validators.js";
import { isDirectory, isFile } from "../../utils/fileHelper.js";
import {
  DirectoryNotFound,
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidPath,
  InvalidSecond,
  NotFile,
  NotVideo,
} from "../../errors/video.error.js";
import version from "../../version.js"
import { ensureTool } from "../../utils/cacheTools.js";

export class Video implements VideoInterface {
  static readonly version = version
  #input: string

  #checked: "uncheck" | "file" | "video" | null = "uncheck"


  constructor(input: string) {
    this.#input = input
  }

  get input(): string {
    return this.#input
  }

  set input(value: string) {
    this.#input = value

    this.#checked = "uncheck"
  }

  // Meta data related methods
  async #isVideo(): Promise<void | never> {
    if (this.#checked === "uncheck") {
      const isFileResult = await isFile(this.#input);
      if (!isFileResult) {
        this.#checked = null
        throw new NotFile({ input_path: this.#input })
      }

      const isVideoResult = await isVideoCommand(this.#input);

      if (!isVideoResult) {
        this.#checked = "file"
        throw new NotVideo({ input_path: this.#input });
      }
      this.#checked = "video"
      return
    }

    switch (this.#checked) {
      case "file":
        throw new NotVideo({ input_path: this.#input });
        break;

      case null:
        throw new NotFile({ input_path: this.#input })
        break;

      default:
        break;
    }
  }

  async videoMeta(): Promise<VideoMetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.#input);

    const metaData = videoMetaDataPreparer(data);

    return metaData;
  }

  async audioMeta(): Promise<AudioMetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.#input);

    const metaData = audioMetaDataPreparer(data);

    return metaData;
  }

  async fileMeta(): Promise<FileMetaData> {
    await this.#isVideo();
    const data = await fileMetaDataPreparer(this.#input);

    return data;
  }

  async formatMeta(): Promise<FormatMetaData> {
    await this.#isVideo();
    const data = await formatDataCommand(this.#input);

    const metaData = formatMetaDataPreparer(data);

    return metaData;
  }

  async meta(): Promise<MetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.#input);

    const metaData = await metaDataPreparer(data, this.#input);

    return metaData;
  }

  static async meta(path: string): Promise<MetaData> {
    await new this(path).#isVideo();
    const data = await metaDataCommand(path);

    const metaData = await metaDataPreparer(data, path);

    return metaData;
  }

  async #meta(): Promise<MetaData> {
    const data = await metaDataCommand(this.#input);

    const metaData = await metaDataPreparer(data, this.#input);

    return metaData;
  }

  // basic file operations
  async isVideo(): Promise<boolean> {
    const result = await isVideoHelper(this.#input);
    return result;
  }

  // static basic file operations
  static async isVideo(path: string): Promise<boolean> {
    const result = await isVideoHelper(path);
    return result;
  }

  // mime changers
  async #checkCommands(checks: Array<"ffmpeg" | "ffprobe">) {
    const ffmpeg = checks.find(check => check === "ffmpeg")
    const ffprobe = checks.find(check => check === "ffprobe")

    if (ffmpeg) {
      await ensureTool(ffmpeg, FFmpegNotFound)
    }

    if (ffprobe) {
      await ensureTool(ffprobe, FFprobeNotFound)
    }
  }

  async #preProcessing(destination: string) {
    if (typeof destination !== "string") {
      throw new InvalidPath({ given: destination });
    }

    const isOutputPath = await isDirectory(destination);

    if (!isOutputPath) {
      throw new DirectoryNotFound({ input: destination });
    }

    await this.#checkCommands(["ffmpeg"]);
    await this.#isVideo();
  }

  async toMime(
    type: VideoMimeTypes,
    destination: string,
    options?: VideoOption,
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const result = await conversionCommand(
      this.#input,
      destination,
      type,
      video.duration,
      options
    );

    return result;
  }

  async toAudio(
    type: AudioMimeTypes,
    destination: string,
    options?: VideoOption,
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();

    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const result = await toAudioCommand(
      this.#input,
      destination,
      type,
      video.duration,
      options
    );

    return result;
  }

  async #checkSeconds(start: unknown, end: unknown, duration: number): Promise<{ start: number, end: number }> {
    if (!isNumber(start)) {
      throw new InvalidSecond(
        "Expected a non-negative finite number for the timestamp.",
        {
          start: start,
          end: end,
          duration,
        });
    }

    if (!isNumber(end)) {
      throw new InvalidSecond("Expected a non-negative finite number for the timestamp.", {
        start: start,
        end: end,
        duration,
      });
    }

    const startSecond = Number(start)
    const endSecond = Number(end)

    if (!Number.isFinite(startSecond)) {
      throw new InvalidSecond("Expected a non-negative finite number for the timestamp.", {
        start: startSecond,
        end: endSecond,
        duration,
      });
    }

    if (!Number.isFinite(endSecond)) {
      throw new InvalidSecond("Expected a non-negative finite number for the timestamp.", {
        start: startSecond,
        end: endSecond,
        duration,
      });
    }

    if (startSecond < 0) {
      throw new InvalidSecond("Expected a non-negative finite number for the timestamp.", {
        start: startSecond,
        end: endSecond,
        duration,
      });
    }

    if (endSecond - startSecond <= 0) {
      throw new InvalidSecond("Start time must be less than end time.", {
        start: startSecond,
        end: endSecond,
        duration,
      });
    }

    if (endSecond > duration) {
      throw new InvalidSecond("End time exceeds the video duration.", {
        start: startSecond,
        end: endSecond,
        duration,
      });
    }

    return { start: startSecond, end: endSecond }
  }

  // trimming the video
  async trim(
    start: number,
    end: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    await this.#preProcessing(destination);
    const { video } = await this.#meta();
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const seconds = await this.#checkSeconds(start, end, video.duration)

    const result = await trimCommand(
      this.#input,
      destination,
      seconds.end - seconds.start,
      seconds.start,
      seconds.end,
      options?.onProgress,
      options,
      options?.name
    );

    return result;
  }

  async trimStart(
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const { start, end } = await this.#checkSeconds(second, video.duration, video.duration)

    const result = await trimCommand(
      this.#input,
      destination,
      end - start,
      start,
      end,
      options?.onProgress,
      options,
      options?.name
    );

    return result;
  }

  async trimEnd(
    second: number,
    destination: string,
    options?: VideoTrimOption,
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const { start, end } = await this.#checkSeconds(0, second, video.duration)

    const result = await trimCommand(
      this.#input,
      destination,
      end - start,
      start,
      end,
      options?.onProgress,
      options,
      options?.name
    );

    return result;
  }

  async split(
    second: number,
    destination: string,
    options?: VideoSplitOption,
  ): Promise<Array<string>> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();
    if (!video.duration) {
      throw new InvalidSecond("Could not extract the video duration", {
        start: null,
        end: null,
        duration: video.duration
      });
    }

    const { start } = await this.#checkSeconds(second, video.duration, video.duration)

    const results = await splitCommand(
      this.#input,
      destination,
      video.duration,
      start,
      options?.onProgressV1,
      options?.onProgressV2,
      options,
    );

    return results;
  }
}
