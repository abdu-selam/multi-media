import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  audioConvertArgs,
  trimVideoArgs,
  videoConvertArgs,
} from "../../../../src/services/args.service.js";
import {
  AudioMimeTypes,
  VideoMimeTypes,
} from "../../../../src/types/video.types.js";
import { audioFormats, videoFormats } from "../../../../src/data/formats.js";
import { InvalidMime, PathExist } from "../../../../src/errors/video.error.js";
import fs from "node:fs/promises";

const BASE_PATH = join(process.cwd(), "tests", "temp");
const INPUT_DATAS = [
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    mime: "mp4",
    options: { overwrite: true },
  },
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    mime: "mp4",
    options: { overwrite: false, name: "video.mp4" },
  },
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    mime: "mp3",
    options: { overwrite: false, name: "audio.mp3" },
  },
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    mime: "mp3",
    options: { overwrite: true },
  },
];

const TRIM_INPUTS = [
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    start: 56,
    end: 89,
    options: { overwrite: false },
    name: "video-out.mp4",
  },
  {
    input: join(BASE_PATH, "video.mp4"),
    output: join(BASE_PATH, Date.now().toString()),
    start: 56,
    end: 89,
    options: { overwrite: true, copy: true },
  },
];

describe("Test video convert argument generators", () => {
  it("Test success video convert args", async () => {
    const inputData = INPUT_DATAS[0];

    const mime = inputData.mime as VideoMimeTypes;
    const argsPromise = videoConvertArgs(
      inputData.input,
      inputData.output,
      mime,
      inputData.options,
    );

    expect(argsPromise).toBeInstanceOf(Promise);
    await expect(argsPromise).resolves.toBeInstanceOf(Array);

    const config = videoFormats[mime];

    const expected = [
      "-y",
      "-i",
      inputData.input,
      "-c:v",
      config.videoCodec,
      ...(config.videoArgs ?? []),
      "-c:a",
      config.audioCodec,
      ...(config.audioArgs ?? []),
      ...(config.outputArgs ?? []),
      "-f",
      config.ffmpegFormat,
      "-progress",
      "pipe:1",
      "-nostats",
    ];
    const args = await argsPromise;
    const output = args.at(-1);

    expect(args).toBeInstanceOf(Array);

    expect(args).toHaveLength(expected.length + 1);
    expect(args.slice(0, args.length - 1)).toEqual(expected);

    expect(output).toMatch(/video-\d+-([a-zA-Z0-9]{8})\.mp4$/);
  });

  it("Test success video convert args with name given", async () => {
    const inputData = INPUT_DATAS[0];

    const mime = inputData.mime as VideoMimeTypes;
    const argsPromise = videoConvertArgs(
      inputData.input,
      inputData.output,
      mime,
      { ...inputData.options, name: "video" },
    );

    const args = await argsPromise;
    const output = args.at(-1);

    expect(output).toMatch(/video\.mp4$/);
  });

  it.each([
    { mime: "mp3" },
    { mime: 78 },
    { mime: [] },
    { mime: {} },
    { mime: null },
    { mime: undefined },
  ])("Test mime type $mime in video convert args", async ({ mime }) => {
    const inputData = INPUT_DATAS[0];

    const argsPromise = videoConvertArgs(
      inputData.input,
      inputData.output,
      mime as VideoMimeTypes,
      inputData.options,
    );

    expect(argsPromise).toBeInstanceOf(Promise);
    await expect(argsPromise).rejects.toThrow(InvalidMime);
    await expect(argsPromise).rejects.toThrow("Invalid video mime type");
  });

  it("Test no overwrite option video convert args", async () => {
    const inputData = INPUT_DATAS[1];
    await fs.mkdir(inputData.output, { recursive: true });

    const filePath = join(inputData.output, inputData.options.name!);
    await fs.writeFile(filePath, "test", "utf8");

    try {
      const argsPromise = videoConvertArgs(
        inputData.input,
        inputData.output,
        inputData.mime as VideoMimeTypes,
        inputData.options,
      );

      expect(argsPromise).toBeInstanceOf(Promise);
      await expect(argsPromise).rejects.toThrow(PathExist);
    } finally {
      await fs.rm(inputData.output, { recursive: true });
    }
  });
});

describe("Test video to audio convert args", () => {
  it.each([
    { mime: "mp4" },
    { mime: 78 },
    { mime: [] },
    { mime: {} },
    { mime: null },
    { mime: undefined },
  ])("Test mime type $mime in audio convert args", async ({ mime }) => {
    const inputData = INPUT_DATAS[2];

    const argsPromise = audioConvertArgs(
      inputData.input,
      inputData.output,
      mime as AudioMimeTypes,
      inputData.options,
    );

    expect(argsPromise).toBeInstanceOf(Promise);
    await expect(argsPromise).rejects.toThrow(InvalidMime);
    await expect(argsPromise).rejects.toThrow("Invalid audio mime type");
  });

  it("Test no overwrite option audio convert args", async () => {
    const inputData = INPUT_DATAS[2];
    await fs.mkdir(inputData.output, { recursive: true });

    const filePath = join(inputData.output, inputData.options.name!);
    await fs.writeFile(filePath, "test", "utf8");

    try {
      const argsPromise = audioConvertArgs(
        inputData.input,
        inputData.output,
        inputData.mime as AudioMimeTypes,
        inputData.options,
      );

      expect(argsPromise).toBeInstanceOf(Promise);
      await expect(argsPromise).rejects.toThrow(PathExist);
    } finally {
      await fs.rm(inputData.output, { recursive: true });
    }
  });

  it("Test success audio convert args", async () => {
    const inputData = INPUT_DATAS[3];

    const mime = inputData.mime as AudioMimeTypes;
    const argsPromise = audioConvertArgs(
      inputData.input,
      inputData.output,
      mime,
      inputData.options,
    );

    expect(argsPromise).toBeInstanceOf(Promise);
    await expect(argsPromise).resolves.toBeInstanceOf(Array);

    const config = audioFormats[mime];

    const expected = [
      "-y",
      "-i",
      inputData.input,
      "-vn",
      "-map",
      "0:a:0",
      "-c:a",
      String(config.codec),
      "-b:a",
      String(config.bitrate),
      "-ar",
      String(config.sampleRate),
      "-ac",
      String(config.channels),
      "-progress",
      "pipe:1",
      "-nostats",
    ];
    const args = await argsPromise;
    const output = args.at(-1);

    expect(args).toBeInstanceOf(Array);

    expect(args).toHaveLength(expected.length + 1);
    expect(args.slice(0, args.length - 1)).toEqual(expected);

    expect(output).toMatch(/audio-\d+-([a-zA-Z0-9]{8})\.mp3$/);
  });

  it("Test success audio convert args with name given", async () => {
    const inputData = INPUT_DATAS[3];

    const mime = inputData.mime as AudioMimeTypes;
    const argsPromise = audioConvertArgs(
      inputData.input,
      inputData.output,
      mime,
      { ...inputData.options, name: "audio" },
    );

    const args = await argsPromise;
    const output = args.at(-1);

    expect(output).toMatch(/audio\.mp3$/);
  });
});

describe("Test trim video args service", () => {
  // path exist
  it("Trim video with path exist", async () => {
    const inputData = TRIM_INPUTS[0];
    await fs.mkdir(inputData.output, { recursive: true });

    const filePath = join(inputData.output, inputData.name!);
    await fs.writeFile(filePath, "test", "utf8");

    try {
      const argsPromise = trimVideoArgs(
        inputData.input,
        inputData.output,
        inputData.start,
        inputData.end,
        inputData.options,
        inputData.name,
      );

      expect(argsPromise).toBeInstanceOf(Promise);
      await expect(argsPromise).rejects.toThrow(PathExist);
    } finally {
      await fs.rm(inputData.output, { recursive: true });
    }
  });

  it("Check trim args existence", async () => {
    const inputData = TRIM_INPUTS[1];

    const argsPromise = trimVideoArgs(
      inputData.input,
      inputData.output,
      inputData.start,
      inputData.end,
      inputData.options,
    );

    expect(argsPromise).toBeInstanceOf(Promise);
    await expect(argsPromise).resolves.toBeInstanceOf(Array);

    const args = await argsPromise;

    const duration = inputData.end - inputData.start;

    const config = videoFormats["mp4"];
    const startExpected = [
      "-y",
      "-ss",
      inputData.start.toFixed(3),
      "-i",
      inputData.input,
      "-t",
      duration.toFixed(3),
      "-map",
      "0:v?",
      "-map",
      "0:a?",
    ];
    const output = args.at(-1);
    const endExpected = [
      ...(config.outputArgs ?? []),
      "-f",
      config.ffmpegFormat,
      "-progress",
      "pipe:1",
      "-nostats",
    ];

    expect(args.slice(0, 11)).toEqual(startExpected);
    expect(args.slice(-8, -1)).toEqual(endExpected);
    expect(output).toMatch(/video-\d+-([a-zA-Z0-9]{8})\.mp4$/);
  });

  // copy check
  it("check copy option args", async () => {
    const inputData = TRIM_INPUTS[1];

    const argsPromise = trimVideoArgs(
      inputData.input,
      inputData.output,
      inputData.start,
      inputData.end,
      inputData.options,
    );

    const args = await argsPromise;
    const expected = ["-c", "copy", "-avoid_negative_ts", "make_zero"];

    expect(args.slice(-12, -8)).toEqual(expected);
  });

  it("check no copy option args", async () => {
    const inputData = TRIM_INPUTS[0];

    const argsPromise = trimVideoArgs(
      inputData.input,
      inputData.output,
      inputData.start,
      inputData.end,
      inputData.options,
      inputData.name,
    );

    const args = await argsPromise;

    const config = videoFormats["mp4"];
    const expected = [
      "-c:v",
      config.videoCodec,
      ...(config.videoArgs ?? []),
      "-c:a",
      config.audioCodec,
      ...(config.audioArgs ?? []),
    ];

    const output = args.at(-1);

    expect(args.slice(-22, -8)).toEqual(expected);
    expect(output).toMatch(/video-out.mp4$/);
  });
});
