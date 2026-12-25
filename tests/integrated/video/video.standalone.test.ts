import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  isVideo,
  splitVideo,
  trimVideo,
  videoMeta,
  videoToAudio,
  videoToMime,
} from "../../../src/core";
import { mkdir, rm } from "node:fs/promises";

const path = (input: string): string =>
  join(process.cwd(), "tests", "fixtures", input);

const folder = join(process.cwd(), "tests", "temp", Date.now().toString());

beforeEach(async () => {
  await mkdir(folder, { recursive: true });
});

afterEach(async () => {
  await rm(folder, { recursive: true });
});

describe("check for meta function", () => {
  it("check valid metas ", async () => {
    const path = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");

    const meta = await videoMeta(path);

    expect(meta).toMatchObject({
      file: expect.any(Object),
      video: expect.any(Object),
      audio: expect.any(Object),
      format: expect.any(Object),
      tags: expect.any(Object),
    });
  });
});

describe("check is video method", () => {
  it("testing is video method for ", async () => {
    const path = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");
    const video = isVideo(path);

    await expect(video).resolves.toBe(true);
  });
});

describe("video mime changer tests", () => {
  it(`Check mime changer `, async () => {
    const path = join(process.cwd(), "tests", "fixtures", "test-video-01.mp4");

    const check = await videoToMime(path, "mp4", folder);

    const re = new RegExp(`\\.mp4$`);
    expect(check).toMatch(re);
    const videoCheck = await isVideo(check);

    expect(videoCheck).toBe(true);
  });
});

describe("video to audio changer tests", () => {
  it(`Check mime changer`, async () => {
    const check = await videoToAudio(path("test-video-01.mp4"), "mp3", folder, {
      mkdir: true,
    });

    const re = new RegExp(`\\.mp3$`);
    expect(check).toMatch(re);
  });
});

describe("Test video trim method", () => {
  it("check valid trim", async () => {
    const check = trimVideo(path("test-video-01.mp4"), 2, 7, folder, {
      mkdir: true,
    });

    expect(check).toBeInstanceOf(Promise);
    await expect(check).resolves.toMatch(/\.mp4$/);

    const meta = (await videoMeta(await check)).video;
    expect(meta.duration).toBeLessThan(6);
    expect(meta.duration).toBeGreaterThan(4);
  });
});

describe("Test video split method", () => {
  it("check valid split", async () => {
    const check = splitVideo(path("test-video-01.mp4"), 4, folder, {
      mkdir: true,
    });
    expect(check).toBeInstanceOf(Promise);
    await expect(check).resolves.toBeInstanceOf(Array);
    await expect(check).resolves.toHaveLength(2);
  });
});
