import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createFolder, createTempName } from "../../../src/utils/fileHelper.js";
import { join } from "node:path";
import { rm, stat, writeFile } from "node:fs/promises";
import { mkdir } from "node:fs/promises";
import {
  InvalidPath,
  PathExist,
  PathNotDirectory,
} from "../../../src/errors/video.error.js";

describe("creat folder tests", () => {
  beforeEach(async () => {
    const path = join(process.cwd(), "tests", "temp");

    await mkdir(path, { recursive: true });
  });

  afterEach(async () => {
    const path = join(process.cwd(), "tests", "temp");

    await rm(path, { recursive: true });
  });

  it("check if it makes dir", async () => {
    const path = join(process.cwd(), "tests", "temp", "output");
    const mkDir = createFolder(path);

    expect(mkDir).toBeInstanceOf(Promise);
    await expect(mkDir).resolves.toBeUndefined();

    const pathStat = stat(path);
    expect((await pathStat).isDirectory()).toBeTruthy();
  });

  it("Check folder create with file name", async () => {
    const fileName = join(process.cwd(), "tests", "temp", "output.txt");

    await writeFile(fileName, "test", "utf8");

    const mkDir = createFolder(fileName);

    expect(mkDir).toBeInstanceOf(Promise);
    await expect(mkDir).rejects.toThrow(PathExist);
  });

  it("Check folder create with a name containing file", async () => {
    const fileName = join(process.cwd(), "tests", "temp", "output");
    const folderName = join(process.cwd(), "tests", "temp", "output", "videos");

    await writeFile(fileName, "test", "utf8");
    const mkDir = createFolder(folderName);

    expect(mkDir).toBeInstanceOf(Promise);
    await expect(mkDir).rejects.toThrow(PathNotDirectory);
  });

  it.each([
    { type: "object", path: {} },
    { type: "array", path: [] },
    { type: "number", path: 2 },
  ])(
    "Check folder with invalid input fro type $type and path $path",
    async ({ path }) => {
      const mkDir = createFolder(path as string);

      expect(mkDir).toBeInstanceOf(Promise);
      await expect(mkDir).rejects.toThrow(InvalidPath);
    },
  );
});

describe("Check temp name generator", () => {
  it.each([
    { input: "video.mp4", to: /^video\.temp-([a-zA-Z0-9-]{36})\.mp4/ },
    { input: "video", to: /^video\.temp-([a-zA-Z0-9-]{36})/ },
    {
      input: "video.test.mp4",
      to: /^video\.test\.temp-([a-zA-Z0-9-]{36})\.mp4/,
    },
  ])("check creating temporary file name $input", ({ input, to }) => {
    const newName = createTempName(input);

    expect(newName).toMatch(to);
  });
});
