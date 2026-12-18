import { describe, it, expect } from "vitest";
import { Video } from "../../../src/core/index.js";
import { InvalidPath } from "../../../src/errors";
import { CommandOptions } from "../../../src/types/video.types.js";

describe("Check class construction", () => {
  it.each([
    { input: "" },
    { input: [] },
    { input: {} },
    { input: null },
    { input: undefined },
    { input: NaN },
    { input: 89 },
  ])("Check invalid input $input arguments", ({ input }) => {
    const check = () => new Video(input as string);

    expect(check).toThrow(InvalidPath);
  });

  it.each([
    { ffmpeg: "ffmpeg", ffprobe: "ffprobe" },
    { ffmpeg: "", ffprobe: "" },
    { ffmpeg: {}, ffprobe: {} },
    { ffmpeg: null, ffprobe: null },
    { ffmpeg: undefined, ffprobe: undefined },
    { ffmpeg: 67, ffprobe: 67 },
    { ffmpeg: "ffmpeg", ffprobe: undefined },
  ] as CommandOptions[])(
    "check valid class constructions for ffmpeg path: $ffmpeg ffprobe path: $ffprobe",
    ({ ffmpeg, ffprobe }) => {
      const video = new Video("video.mp4", { ffmpeg, ffprobe });

      expect(video.excutePath).toEqual({
        ffmpeg: "ffmpeg",
        ffprobe: "ffprobe",
      });
    },
  );

  it("custom excution paths", () => {
    const video = new Video("video.mp4", {
      ffmpeg: "/usr/bin/ffmpeg",
      ffprobe: "/usr/bin/ffprobe",
    });

    expect(video.excutePath).toEqual({
      ffmpeg: "/usr/bin/ffmpeg",
      ffprobe: "/usr/bin/ffprobe",
    });
  });
});
