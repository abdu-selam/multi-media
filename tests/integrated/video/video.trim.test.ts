import { join } from "node:path";
import { describe } from "node:test";
import { Video } from "../../../src/core";
import { afterAll, beforeAll, expect, it } from "vitest";
import { mkdir, rm } from "node:fs/promises";
import { InvalidSecond } from "../../../src/errors";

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

describe("Test video trim method", async () => {
  const folder = join(process.cwd(), "tests", "temp", Date.now().toString());

  beforeAll(async () => {
    await mkdir(folder, { recursive: true });
  });

  afterAll(async () => {
    await rm(folder, { recursive: true });
  });
  it("check valid trim", async () => {
    const video = new Video(path(videos[0].input));

    const check = video.trim(2, 7, folder);
    expect(check).toBeInstanceOf(Promise);
    await expect(check).resolves.toMatch(/\.mp4$/);

    const meta = (await Video.meta(await check)).video;
    expect(meta.duration).toBeLessThan(6);
    expect(meta.duration).toBeGreaterThan(4);
  });

  it.each([
    { start: 0, end: 0 },
    { start: -2, end: 4 },
    { start: 4, end: 2 },
  ])(
    "check invalid second check for start $start and end $end",
    async ({ start, end }) => {
      const video = new Video(path(videos[0].input));

      const check = video.trim(start, end, folder);
      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(InvalidSecond);
    },
  );
});
