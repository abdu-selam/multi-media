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
  VideoBasicOption,
} from "../../types/video.types.js";
import {
  converssionCommand,
  formatDataCommand,
  metaDataCommand,
  splitCommand,
  streamDataCommand,
  toAudioCommand,
  trimCommand,
} from "../../comands/excute.js";
import {
  audioMetaDataPreparer,
  fileMetaDataPreparer,
  formatMetaDataPreparer,
  metaDataPreparer,
  videoMetaDataPreparer,
} from "../../utils/terminalHelper.js";
import nodePath from "node:path";
import { isVideo as isVideoHelper } from "../../comands/checking.js";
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

  async rename(name: string): Promise<void> {
    const fileMeta = await this.fileMeta();
    const ext = fileMeta.extension;

    const newPath = nodePath.join(this.#folder, `${name}${ext}`);

    await fs.rename(this.input, newPath);

    this.input = newPath;
    this.#filename = `${name}${ext}`;
  }

  async move(to: string): Promise<void> {
    if (typeof to !== "string") {
      raiseError("path");
    }

    const check = await isVideoHelper(this.input);

    if (!check) {
      raiseError("notvideo");
    }

    await fs.mkdir(to, {
      recursive: true,
    });

    const newPath = nodePath.join(to, this.#filename);

    await fs.rename(this.input, newPath);

    this.input = newPath;
    this.#folder = to;
  }

  async copy(to: string): Promise<void> {
    if (typeof to !== "string") {
      raiseError("path");
    }

    const check = await isVideoHelper(this.input);

    if (!check) {
      raiseError("notvideo");
    }

    await fs.mkdir(to, {
      recursive: true,
    });

    const newPath = nodePath.join(to, this.#filename);

    await fs.copyFile(this.input, newPath);
  }

  async delete(): Promise<void> {
    const check = await isVideoHelper(this.input);

    if (!check) {
      raiseError("notvideo");
    }

    await fs.unlink(this.input);
  }

  // static basic file operations
  static async isVideo(path: string): Promise<boolean> {
    const result = await isVideoHelper(path);
    return result;
  }

  static async rename(path: string, newname: string): Promise<void> {
    const fileMeta = await fileMetaDataPreparer(path);

    const folder = fileMeta.folder;
    const ext = fileMeta.extension;

    const newPath = nodePath.join(folder, `${newname}${ext}`);

    await fs.rename(path, newPath);
  }

  static async move(video: string, to: string): Promise<void> {
    if (typeof to !== "string") {
      raiseError("path");
    }

    const fileMeta = await fileMetaDataPreparer(video);

    await fs.mkdir(to, {
      recursive: true,
    });

    const newPath = nodePath.join(to, fileMeta.filename);
    await fs.rename(video, newPath);
  }

  static async copy(video: string, to: string): Promise<void> {
    if (typeof to !== "string") {
      raiseError("path");
    }

    const fileMeta = await fileMetaDataPreparer(video);

    await fs.mkdir(to, {
      recursive: true,
    });

    const newPath = nodePath.join(to, fileMeta.filename);

    await fs.copyFile(video, newPath);
  }

  static async delete(path: string): Promise<void> {
    const check = await isVideoHelper(path);

    if (!check) {
      raiseError("notvideo");
    }

    await fs.unlink(path);
  }

  // mime changers
  async #checkCommands(checks: Array<"ffmpeg" | "ffprobe">) {
    const checking = await checkCommands(checks);

    if (checking) {
      raiseError(checking);
    }
  }

  async toMime(
    type: VideoMimeTypes,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    const { video, file } = await this.#meta();

    await converssionCommand(
      this.input,
      destination,
      type,
      video.duration,
      file.size,
      file.extension,
      options.logs,
      options.onProgres,
    );
  }

  // video to audio changer
  async toAudio(
    type: AudioMimeTypes,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    const { video, file } = await this.#meta();

    await toAudioCommand(
      this.input,
      destination,
      type,
      video.duration,
      file.size,
      file.extension,
      options.logs,
      options.onProgres,
    );
  }

  // trimming the video
  async trim(
    startSecond: number,
    endSecond: number,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    // check the start and destination
    if (!isNumber(startSecond) || !isNumber(endSecond)) {
      raiseError("second");
    }

    const start = Number(startSecond);
    const end = Number(endSecond);

    if (!Number.isFinite(start) || !Number.isFinite(end)) {
      raiseError("limit");
    }

    if (start < 0) {
      raiseError("limit");
    }

    if (end - start <= 0) {
      raiseError("limit");
    }

    const { video, file } = await this.#meta();

    if (end >= video.duration) {
      raiseError("limit");
    }

    await trimCommand(
      this.input,
      destination,
      video.duration,
      file.size,
      start,
      end,
      options.logs,
      options.onProgres,
    );
  }

  async trimStart(
    second: number,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    const { video, file } = await this.#meta();

    const end = video.duration;

    if (end - start <= 0) {
      raiseError("limit");
    }

    await trimCommand(
      this.input,
      destination,
      video.duration,
      file.size,
      start,
      end,
      options.logs,
      options.onProgres,
    );
  }

  async trimEnd(
    second: number,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    const { video, file } = await this.#meta();

    if (end >= video.duration) {
      raiseError("limit");
    }

    if (end === 0) {
      raiseError("limit");
    }

    await trimCommand(
      this.input,
      destination,
      video.duration,
      file.size,
      start,
      end,
      options.logs,
      options.onProgres,
    );
  }

  async split(
    second: number,
    destination: string,
    options: VideoBasicOption = {
      logs: false,
      onProgres: () => {},
    },
  ): Promise<void> {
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

    if (!isNumber(second)) {
      raiseError("second");
    }

    const start = Number(second);

    if (start <= 0) {
      raiseError("limitSecond");
    }

    const { video, file } = await this.#meta();

    if (video.duration <= start) {
      raiseError("limitSecond");
    }

    await splitCommand(
      this.input,
      destination,
      video.duration,
      file.size,
      start,
      options.logs,
      options.onProgres,
    );
  }
}
