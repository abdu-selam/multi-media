import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { Video } from "../../../src/core";
import { NotFile } from "../../../src/errors";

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

describe("meta data extractors", () => {
  it("invalid video file check", async () => {
    const path = join(process.cwd(), "tests", "fixtures", "input,mp4");
    const video = new Video(path);

    const check = () => video.videoMeta();
    await expect(check).rejects.toThrow(NotFile);
  });

  it.each(videos)(
    "check video meta data for video $input",
    async ({ input }) => {
      const path = join(process.cwd(), "tests", "fixtures", input);

      const video = new Video(path);
      const meta = await video.videoMeta();

      const keys = [...Object.keys(meta)];
      if (!keys.length) {
        expect(meta).toEqual({});
        return;
      }

      expect(meta).toMatchObject({
        codecName: expect.any(String),
        codecLongName: expect.any(String),
        width: expect.toSatisfy(
          (value) => value === undefined || typeof value === "number",
        ),
        height: expect.toSatisfy(
          (value) => value === undefined || typeof value === "number",
        ),
        frameRate: expect.any(String),
        bitrate: expect.toSatisfy(
          (value) => value === undefined || typeof value === "number",
        ),
        aspectRatio: expect.toSatisfy(
          (value) => value === undefined || typeof value === "string",
        ),
        duration: expect.toSatisfy(
          (value) => value === undefined || typeof value === "number",
        ),
      });
    },
  );

  it.each(videos)("check valid audio metas $input", async ({ input }) => {
    const path = join(process.cwd(), "tests", "fixtures", input);

    const video = new Video(path);
    const meta = await video.audioMeta();

    const keys = [...Object.keys(meta)];
    if (!keys.length) {
      expect(meta).toEqual({});
      return;
    }

    expect(meta).toMatchObject({
      codecName: expect.any(String),
      codecLongName: expect.any(String),
      sampleRate: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
      bitrate: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
      channels: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
      duration: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
    });
  });

  it.each(videos)("check valid format metas $input", async ({ input }) => {
    const path = join(process.cwd(), "tests", "fixtures", input);

    const video = new Video(path);
    const meta = await video.formatMeta();

    const keys = [...Object.keys(meta)];
    if (!keys.length) {
      expect(meta).toEqual({});
      return;
    }

    expect(meta).toMatchObject({
      name: expect.any(String),
      longName: expect.toSatisfy(
        (value) => value === undefined || typeof value === "string",
      ),
      bitrate: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
      duration: expect.toSatisfy(
        (value) => value === undefined || typeof value === "number",
      ),
    });
  });

  it.each(videos)("check valid file metas $input", async ({ input }) => {
    const path = join(process.cwd(), "tests", "fixtures", input);

    const video = new Video(path);
    const meta = await video.fileMeta();

    expect(meta).toMatchObject({
      filename: expect.any(String),
      path: expect.any(String),
      folder: expect.any(String),
      extension: expect.any(String),
      size: expect.any(Number),
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
      lastAccessTime: expect.any(Date),
    });
  });

  it.each(videos)("check valid metas $input", async ({ input }) => {
    const path = join(process.cwd(), "tests", "fixtures", input);

    const video = new Video(path);
    const meta = await video.meta();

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
  it.each(videos)("testing is video method for $input", async ({ input }) => {
    const path = join(process.cwd(), "tests", "fixtures", input);
    const video = new Video(path);

    await expect(video.isVideo()).resolves.toBe(true);
  });
});
