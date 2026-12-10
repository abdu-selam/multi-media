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
} from "../../utils/terminalHelper.js";
import {
  isVideoCommand,
  isVideo as isVideoHelper,
} from "../../commands/checking.js";
import { checkCommands, isNumber } from "../../utils/validators.js";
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

export class Video implements VideoInterface {
  static readonly version = version
  #input: string

  #checked: {
    ffmpeg: boolean | "uncheck",
    ffprobe: boolean | "uncheck",
    isVideo: "uncheck" | "file" | "video" | null
  } = {
      ffmpeg: "uncheck",
      ffprobe: "uncheck",
      isVideo: "uncheck"
    }

  constructor(input: string) {
    this.#input = input
  }

  get input(): string {
    return this.#input
  }

  set input(value: string) {
    this.#input = value

    this.#checked = {
      ffmpeg: "uncheck",
      ffprobe: "uncheck",
      isVideo: "uncheck"
    }
  }

  // Meta data related methods
  async #isVideo(): Promise<void | never> {
    if (this.#checked.isVideo === "uncheck") {
      const isFileResult = await isFile(this.#input);
      if (!isFileResult) {
        this.#checked.isVideo = null
        throw new NotFile({ input_path: this.#input })
      }

      const isVideoResult = await isVideoCommand(this.#input);

      if (!isVideoResult) {
        this.#checked.isVideo = "file"
        throw new NotVideo({ input_path: this.#input });
      }
      this.#checked.isVideo = "video"
      return
    }

    switch (this.#checked.isVideo) {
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
    const preCheck = this.#checked.ffmpeg === true && this.#checked.ffprobe === true
    if (preCheck) {
      return
    }

    if (checks.length === 1) {
      const value = checks[0]
      if (value && this.#checked[value] === true) {
        return
      }
    }

    const rechecks = checks.filter(check => this.#checked[check] === "uncheck")
    const checking = await checkCommands(rechecks);

    if (checking === "ffmpeg") {
      this.#checked.ffmpeg = false
      throw new FFmpegNotFound();
    } else if (checking === "ffprobe") {
      this.#checked.ffprobe = false
      throw new FFprobeNotFound();
    }

    rechecks.forEach(check => {
      if (["ffmpeg", "ffprobe"].includes(check)) {
        this.#checked[check] = true
      }
    });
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

    const result = await toAudioCommand(
      this.#input,
      destination,
      type,
      video.duration,
      options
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
    await this.#preProcessing(destination);

    // check the start and destination
    if (!isNumber(start)) {
      throw new InvalidSecond({
        given: start,
        reason: "start second is not number",
        type: "second",
      });
    }

    if (!isNumber(end)) {
      throw new InvalidSecond({
        given: end,
        reason: "end second is not number",
        type: "second",
      });
    }

    const startSecond = Number(start);
    const endSecond = Number(end);

    if (!Number.isFinite(startSecond)) {
      throw new InvalidSecond({
        given: startSecond,
        reason: "start second is not finite",
        type: "second",
      });
    }

    if (!Number.isFinite(endSecond)) {
      throw new InvalidSecond({
        given: endSecond,
        reason: "end second is not finite",
        type: "second",
      });
    }

    if (startSecond < 0) {
      throw new InvalidSecond({
        given: startSecond,
        reason: "start second is not positive",
        type: "second",
      });
    }

    if (endSecond - startSecond <= 0) {
      throw new InvalidSecond({
        given: {
          start: startSecond,
          end: endSecond,
        },
        reason: "end is less than start",
        type: "diff",
      });
    }

    const { video } = await this.#meta();

    if (endSecond > video.duration) {
      throw new InvalidSecond({
        given: {
          duration: video.duration,
          end: endSecond,
        },
        reason: "end is greater than video duration",
        type: "limit",
      });
    }

    const result = await trimCommand(
      this.#input,
      destination,
      endSecond - startSecond,
      startSecond,
      endSecond,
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

    if (!isNumber(second)) {
      throw new InvalidSecond({
        given: second,
        reason: "trim second is not number",
        type: "second",
      });
    }

    const start = Number(second);

    if (start < 0) {
      throw new InvalidSecond({
        given: start,
        reason: "start second is not positive",
        type: "second",
      });
    }

    if (!Number.isFinite(start)) {
      throw new InvalidSecond({
        given: start,
        reason: "trim second is not finite",
        type: "second",
      });
    }

    const { video } = await this.#meta();

    const end = video.duration;

    if (end - start <= 0) {
      throw new InvalidSecond({
        given: {
          duration: end,
          second: start,
        },
        reason: "second is greater than video duration",
        type: "limit",
      });
    }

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

    if (!isNumber(second)) {
      throw new InvalidSecond({
        given: second,
        reason: "trim second is not number",
        type: "second",
      });
    }

    const start = 0;
    const end = Number(second);

    if (end < 0) {
      throw new InvalidSecond({
        given: end,
        reason: "end second is not positive",
        type: "second",
      });
    }

    if (!Number.isFinite(end)) {
      throw new InvalidSecond({
        given: end,
        reason: "trim second is not finite",
        type: "second",
      });
    }

    const { video } = await this.#meta();

    if (end > video.duration) {
      throw new InvalidSecond({
        given: {
          duration: video.duration,
          end: end,
        },
        reason: "end is greater than video duration",
        type: "limit",
      });
    }

    if (end === 0) {
      throw new InvalidSecond({
        given: end,
        reason: "end is at 0 second",
        type: "second",
      });
    }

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

    if (!isNumber(second)) {
      throw new InvalidSecond({
        given: second,
        reason: "split second is not number",
        type: "second",
      });
    }

    const start = Number(second);

    if (!Number.isFinite(start)) {
      throw new InvalidSecond({
        given: start,
        reason: "split second is not finite",
        type: "second",
      });
    }

    if (start <= 0) {
      throw new InvalidSecond({
        given: start,
        reason: "end second is not positive",
        type: "second",
      });
    }

    const { video } = await this.#meta();

    if (video.duration <= start) {
      throw new InvalidSecond({
        given: {
          duration: video.duration,
          second: start,
        },
        reason: "split second is greater than video duration",
        type: "limit",
      });
    }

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
