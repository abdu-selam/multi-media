import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Video } from "../../../src/core";
import {
  AbortError,
  DirectoryNotFound,
  FFmpegTimeoutError,
} from "../../../src/errors";
import { VideoMimeTypes } from "../../../src/types/video.types";
import { mkdir, rm } from "node:fs/promises";

const videos = [
  { input: "test-video-01.mp4" },
  { input: "test-video-02.webm" },
  { input: "test-video-03.mkv" },
  { input: "test-video-04.mov" },
  { input: "test-video-05.avi" },
  { input: "test-video-06.mpeg" },
  { input: "test-video-07.ogv" },
  { input: "test-video-08.flv" },
  { input: "test-video-09.m4v" },
  { input: "test-video-10.3gp" },
];

const path = (input: string): string =>
  join(process.cwd(), "tests", "fixtures", input);

describe("video mime changer tests", () => {
  const folder = join(process.cwd(), "tests", "temp", Date.now().toString());

  beforeAll(async () => {
    await mkdir(folder, { recursive: true });
  });

  afterAll(async () => {
    await rm(folder, { recursive: true });
  });

  it.each(videos)(
    "invalid destination path check for $input",
    async ({ input }) => {
      const video = new Video(path(input));

      const check = video.toMime("mp4", "output");

      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(DirectoryNotFound);
    },
  );

  it.each([
    { mime: "mp4" },
    { mime: "mkv" },
    { mime: "webm" },
    { mime: "avi" },
    { mime: "mov" },
    { mime: "mpeg" },
    { mime: "ogv" },
    { mime: "flv" },
    { mime: "m4v" },
    { mime: "3gp" },
  ] as { mime: VideoMimeTypes }[])(
    `Check mime changer for mime $mime and input`,
    async ({ mime }) => {
      const video = new Video(path("test-video-01.mp4"));

      const check = await video.toMime(mime, folder);

      const re = new RegExp(`\\.${mime}$`);
      expect(check).toMatch(re);
      const videoCheck = await Video.isVideo(check);

      expect(videoCheck).toBe(true);
    },
  );

  it("check optional name", async () => {
    const video = new Video(path("test-video-01.mp4"));

    const check = await video.toMime("mkv", folder, { name: "testvideo" });

    expect(check).toMatch(/testvideo\.mkv$/);
  });

  it("check timeout option", async () => {
    const video = new Video(path("test-video-01.mp4"));

    const check = video.toMime("mkv", folder, { timeout: 700 });

    await expect(check).rejects.toThrow(FFmpegTimeoutError);
  }, 1000);

  it("check abort option", async () => {
    const video = new Video(path("test-video-01.mp4"));
    const controller = new AbortController();

    const check = video.toMime("mkv", folder, { signal: controller.signal });

    setTimeout(() => {
      controller.abort();
    }, 700);

    await expect(check).rejects.toThrow(AbortError);
  }, 2000);
});
