import { describe, it, expect } from "vitest";
import { Tool } from "../../../src/types/video.types.js";
import {
  checkDestination,
  checkSeconds,
  isToolExist,
  isValidVideo,
} from "../../../src/commands/checking.js";
import {
  DirectoryNotFound,
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidPath,
  InvalidSecond,
  NotFile,
  NotVideo,
} from "../../../src/errors/video.error.js";
import { join } from "node:path";
import { mkdir, rm, writeFile } from "node:fs/promises";

describe("Check tool existence", () => {
  it.each([
    { type: "ffmpeg", tool: "ffmpeg" },
    { type: "ffprobe", tool: "ffprobe" },
    { type: "ffmpeg", tool: "/usr/bin/ffmpeg" },
    { type: "ffprobe", tool: "/usr/bin/ffprobe" },
  ] as Tool[])("check tool $tool exixtence", async ({ tool, type }) => {
    const checker = isToolExist([{ tool, type }]);

    expect(checker).toBeInstanceOf(Promise);
    await expect(checker).resolves.toBeUndefined();
  });

  it("Check invalid ffmpeg paths", async () => {
    const { tool, type } = { type: "ffmpeg", tool: "ffmpeg-invalid" } as Tool;
    const checker = isToolExist([{ tool, type }]);

    await expect(checker).rejects.toThrow(FFmpegNotFound);
  });

  it("Check invalid ffprobe paths", async () => {
    const { tool, type } = { type: "ffprobe", tool: "ffprobe-invalid" } as Tool;
    const checker = isToolExist([{ tool, type }]);

    await expect(checker).rejects.toThrow(FFprobeNotFound);
  });
});

describe("Check valid video", () => {
  it("check non existed file", async () => {
    const check = isValidVideo(
      join(process.cwd(), "tests", "temp", "video.mp4"),
      "ffprobe",
    );

    expect(check).toBeInstanceOf(Promise);
    await expect(check).rejects.toThrow(NotFile);
  });

  it("check non video file", async () => {
    const folder = join(process.cwd(), "tests", "temp", Date.now().toString());
    const file = join(folder, "video.mp4");

    await mkdir(folder, { recursive: true });
    await writeFile(file, "test", "utf8");
    try {
      const check = isValidVideo(file, "ffprobe");

      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(NotVideo);
    } finally {
      await rm(folder, { recursive: true });
    }
  });

  it.each([
    { name: "test-video-01.mp4" },
    { name: "test-video-02.webm" },
    { name: "test-video-03.mkv" },
    { name: "test-video-04.mov" },
    { name: "test-video-05.avi" },
    { name: "test-video-06.mpeg" },
    { name: "test-video-07.ogv" },
    { name: "test-video-08.flv" },
    { name: "test-video-09.m4v" },
    { name: "test-video-10.3gp" },
  ])("check valid video file $name", async ({ name }) => {
    const file = join(process.cwd(), "tests", "fixtures", name);

    const check = isValidVideo(file, "ffprobe");

    expect(check).toBeInstanceOf(Promise);
    await expect(check).resolves.toEqual(file);
  });
});

describe("Testing Destination checker", () => {
  it.each([
    { filePath: {} },
    { filePath: [] },
    { filePath: null },
    { filePath: undefined },
    { filePath: "" },
    { filePath: 90 },
  ])("check invalid destination $destination", async ({ filePath }) => {
    const check = checkDestination(
      filePath as string,
      "video.mp4",
      "ffprobe",
      "ffmpeg",
      false,
    );

    expect(check).toBeInstanceOf(Promise);
    await expect(check).rejects.toThrow(InvalidPath);
  });

  it("check invalid directory", async () => {
    const check = checkDestination(
      join(process.cwd(), "tests", "temp", Date.now().toString()),
      "video.mp4",
      "ffprobe",
      "ffmpeg",
      false,
    );

    expect(check).toBeInstanceOf(Promise);
    await expect(check).rejects.toThrow(DirectoryNotFound);
  });

  it("check create directory", async () => {
    const input = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");
    const destination = join(
      process.cwd(),
      "tests",
      "temp",
      Date.now().toString(),
    );
    const check = checkDestination(
      destination,
      input,
      "ffprobe",
      "ffmpeg",
      true,
    );

    try {
      expect(check).toBeInstanceOf(Promise);
      await expect(check).resolves.toBe(input);
    } finally {
      await rm(destination, { recursive: true });
    }
  });

  it.each([
    { ffmpeg: "ffmpeg", ffprobe: "ffmpeg", error: FFprobeNotFound },
    { ffmpeg: "ffprobe", ffprobe: "ffprobe", error: FFmpegNotFound },
  ])("check invalid tool", async ({ ffmpeg, ffprobe, error }) => {
    const input = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");
    const destination = join(
      process.cwd(),
      "tests",
      "temp",
      Date.now().toString(),
    );
    const check = checkDestination(destination, input, ffprobe, ffmpeg, true);

    try {
      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(error);
    } finally {
      await rm(destination, { recursive: true });
    }
  });

  it("check invalid video", async () => {
    const input = join(process.cwd(), "tests", "fixtures", "video.mp4");
    const destination = join(
      process.cwd(),
      "tests",
      "temp",
      Date.now().toString(),
    );
    const check = checkDestination(
      destination,
      input,
      "ffprobe",
      "ffmpeg",
      true,
    );

    try {
      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(NotFile);
    } finally {
      await rm(destination, { recursive: true });
    }
  });

  it("check valid video", async () => {
    const input = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");
    const destination = join(
      process.cwd(),
      "tests",
      "temp",
      Date.now().toString(),
    );
    const check = checkDestination(
      destination,
      input,
      "ffprobe",
      "ffmpeg",
      true,
    );

    try {
      expect(check).toBeInstanceOf(Promise);
      await expect(check).resolves.toBe(input);
    } finally {
      await rm(destination, { recursive: true });
    }
  });
});

describe("Testing second checker", () => {
  it("check undefined duration", () => {
    const check = () => checkSeconds(0, 30, undefined);

    expect(check).toThrow(InvalidSecond);
    expect(check).toThrow("Could not extract the video duration");
  });

  it.each([
    { start: NaN },
    { start: "" },
    { start: "a" },
    { start: {} },
    { start: [] },
    { start: Infinity },
    { start: null },
    { start: undefined },
    { start: -10 },
  ])("check invalid starting second $start", ({ start }) => {
    const check = () => checkSeconds(start, 30, 45);

    expect(check).toThrow(InvalidSecond);
    expect(check).toThrow(
      "Expected a non-negative finite number for the timestamp.",
    );
  });

  it.each([
    { end: NaN },
    { end: "" },
    { end: "a" },
    { end: {} },
    { end: [] },
    { end: Infinity },
    { end: null },
    { end: undefined },
  ])("check invalid ending second $end", ({ end }) => {
    const check = () => checkSeconds(0, end, 45);

    expect(check).toThrow(InvalidSecond);
    expect(check).toThrow(
      "Expected a non-negative finite number for the timestamp.",
    );
  });

  it.each([
    { start: 25, end: 25 },
    { start: 25, end: 24 },
  ])("check invalid start $start and end $end seconds", ({ end, start }) => {
    const check = () => checkSeconds(start, end, 45);

    expect(check).toThrow(InvalidSecond);
    expect(check).toThrow("Start time must be less than end time.");
  });

  it("check deuration less than end second", () => {
    const check = () => checkSeconds(0, 50, 45);

    expect(check).toThrow(InvalidSecond);
    expect(check).toThrow("End time exceeds the video duration.");
  });

  it.each([
    { start: 0, end: 30, duration: 45 },
    { start: "10", end: "30", duration: 45 },
    { start: 5.5, end: 35.4, duration: 45 },
    { start: "12.5", end: "25.7", duration: 45 },
  ])(
    "Valid seconds for start=$start end=$end duration=$duration test",
    ({ start, end, duration }) => {
      const check = checkSeconds(start, end, duration);

      expect(check).toEqual({
        start: Number(start),
        end: Number(end),
        duration: duration,
      });
    },
  );
});
