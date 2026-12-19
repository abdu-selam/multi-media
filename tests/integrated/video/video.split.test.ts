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

describe("Test video split method", async () => {
  const folder = join(process.cwd(), "tests", "temp", Date.now().toString());

  beforeAll(async () => {
    await mkdir(folder, { recursive: true });
  });

  afterAll(async () => {
    await rm(folder, { recursive: true });
  });
  it("check valid split", async () => {
    const video = new Video(path(videos[0].input));

    const check = video.split(7, folder);
    expect(check).toBeInstanceOf(Promise);
    await expect(check).resolves.toBeInstanceOf(Array);
    await expect(check).resolves.toHaveLength(2);
  });

  it.each([{ second: -2 }, { second: 15 }])(
    "check invalid second check for second $second",
    async ({ second }) => {
      const video = new Video(path(videos[0].input));

      const check = video.split(second, folder);
      expect(check).toBeInstanceOf(Promise);
      await expect(check).rejects.toThrow(InvalidSecond);
    },
  );
});
