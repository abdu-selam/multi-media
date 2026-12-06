import fs from "node:fs/promises";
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
import nodePath from "node:path";
import { isVideo as isVideoHelper } from "../../commands/checking.js";
import { checkCommands, isNumber } from "../../utils/validators.js";
import { raiseError } from "../../utils/helper.js";
import { isDirectory, isPathExist } from "../../utils/fileHelper.js";

export class Video implements VideoInterface {
  #folder: string = "";
  #filename: string = "";

  constructor(public input: string) {
    this.#constructPrivates();
  }

  #constructPrivates() {
    this.#folder = nodePath.dirname(this.input);
    this.#filename = nodePath.basename(this.input);
  }

  // Meta data related methods
  async #isVideo(): Promise<void | never> {
    const isVideoResult = await isVideoHelper(this.input);

    if (!isVideoResult) {
      raiseError("notvideo");
    }
  }

  async videoMeta(): Promise<VideoMetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.input);

    const metaData = videoMetaDataPreparer(data);

    return metaData;
  }

  async audioMeta(): Promise<AudioMetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.input);

    const metaData = audioMetaDataPreparer(data);

    return metaData;
  }

  async fileMeta(): Promise<FileMetaData> {
    await this.#isVideo();
    const data = await fileMetaDataPreparer(this.input);

    return data;
  }

  async formatMeta(): Promise<FormatMetaData> {
    await this.#isVideo();
    const data = await formatDataCommand(this.input);

    const metaData = formatMetaDataPreparer(data);

    return metaData;
  }

  async meta(): Promise<MetaData> {
    await this.#isVideo();
    const data = await metaDataCommand(this.input);

    const metaData = await metaDataPreparer(data, this.input);

    return metaData;
  }

  static async meta(path: string): Promise<MetaData> {
    await new this(path).#isVideo();
    const data = await metaDataCommand(path);

    const metaData = await metaDataPreparer(data, path);

    return metaData;
  }

  async #meta(): Promise<MetaData> {
    const data = await metaDataCommand(this.input);

    const metaData = await metaDataPreparer(data, this.input);

    return metaData;
  }

  // basic file operations
  async isVideo(): Promise<boolean> {
    const result = await isVideoHelper(this.input);
    return result;
  }

  // static basic file operations
  static async isVideo(path: string): Promise<boolean> {
    const result = await isVideoHelper(path);
    return result;
  }

  // mime changers
  async #checkCommands(checks: Array<"ffmpeg" | "ffprobe">) {
    const checking = await checkCommands(checks);

    if (checking) {
      raiseError(checking);
    }
  }

  async #preProcessing(destination: string) {
    await this.#checkCommands(["ffmpeg"]);
    await this.#isVideo();
    // check to
    if (typeof destination !== "string") {
      raiseError("path");
    }

    const isOutputPath = await isDirectory(destination);

    if (!isOutputPath) {
      raiseError("nopath");
    }
  }

  async toMime(
    type: VideoMimeTypes,
    destination: string,
    options: VideoOption = {
      onProgress: () => {},
    },
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();

    const result = await conversionCommand(
      this.input,
      destination,
      type,
      video.duration,
      options.onProgress,
    );

    return result;
  }

  // video to audio changer
  async toAudio(
    type: AudioMimeTypes,
    destination: string,
    options: VideoOption = {
      onProgress: () => {},
    },
  ): Promise<string> {
    await this.#preProcessing(destination);

    const { video } = await this.#meta();

    const result = await toAudioCommand(
      this.input,
      destination,
      type,
      video.duration,
      options.onProgress,
    );

    return result;
  }

  // trimming the video
  async trim(
    start: number,
    end: number,
    destination: string,
    options: VideoOption = {
      onProgress: () => {},
    },
  ): Promise<string> {
    await this.#preProcessing(destination);

    // check the start and destination
    if (!isNumber(start) || !isNumber(end)) {
      raiseError("second");
    }

    const startSecond = Number(start);
    const endSecond = Number(end);

    if (!Number.isFinite(startSecond) || !Number.isFinite(endSecond)) {
      raiseError("limit");
    }

    if (startSecond < 0) {
      raiseError("limit");
    }

    if (endSecond - startSecond <= 0) {
      raiseError("limit");
    }

    const { video } = await this.#meta();

    if (endSecond > video.duration) {
      raiseError("limit");
    }

    const result = await trimCommand(
      this.input,
      destination,
      endSecond - startSecond,
      startSecond,
      endSecond,
      options.onProgress,
    );

    return result;
  }

  async trimStart(
    second: number,
    destination: string,
    options: VideoOption = {
      onProgress: () => {},
    },
  ): Promise<string> {
    await this.#preProcessing(destination);

    if (!isNumber(second)) {
      raiseError("second");
    }

    const start = Number(second);

    if (start < 0) {
      raiseError("limit");
    }

    if (!Number.isFinite(start)) {
      raiseError("limit");
    }

    const { video } = await this.#meta();

    const end = video.duration;

    if (end - start <= 0) {
      raiseError("limit");
    }

    const result = await trimCommand(
      this.input,
      destination,
      end - start,
      start,
      end,
      options.onProgress,
    );

    return result;
  }

  async trimEnd(
    second: number,
    destination: string,
    options: VideoOption = {
      onProgress: () => {},
    },
  ): Promise<string> {
    await this.#preProcessing(destination);

    if (!isNumber(second)) {
      raiseError("second");
    }

    const start = 0;
    const end = Number(second);

    if (end < 0) {
      raiseError("limit");
    }

    if (!Number.isFinite(end)) {
      raiseError("limit");
    }

    const { video } = await this.#meta();

    if (end > video.duration) {
      raiseError("limit");
    }

    if (end === 0) {
      raiseError("limit");
    }

    const result = await trimCommand(
      this.input,
      destination,
      end - start,
      start,
      end,
      options.onProgress,
    );

    return result;
  }

  async split(
    second: number,
    destination: string,
    options: VideoSplitOption = {
      onProgressV1: () => {},
      onProgressV2: () => {},
    },
  ): Promise<Array<string>> {
    await this.#preProcessing(destination);

    if (!isNumber(second)) {
      raiseError("second");
    }

    const start = Number(second);

    if (start <= 0) {
      raiseError("limitSecond");
    }

    const { video } = await this.#meta();

    if (video.duration <= start) {
      raiseError("limitSecond");
    }

    const results = await splitCommand(
      this.input,
      destination,
      video.duration,
      start,
      options.onProgressV1,
      options.onProgressV2,
    );

    return results;
  }
}
