# Multi-Media

A TypeScript/Node.js library for working with video files through **FFmpeg** and **FFprobe**.

`nodemediajs` provides a simple, strongly typed API for video metadata extraction, format conversion, audio extraction, trimming, splitting, and common file operations without requiring you to work directly with FFmpeg commands.

## Features

- Video metadata extraction (codec, resolution, frame rate, bitrate, aspect ratio, duration)
- Audio metadata extraction
- Format (container) metadata extraction
- File metadata extraction (name, folder, extension, size, timestamps)
- Complete media metadata in a single call
- Video format conversion (10 formats)
- Video to audio conversion (6 formats)
- Video trimming (between two points, from a point, or until a point)
- Video splitting
- Rename, move, copy, and delete video files
- Conversion progress callbacks
- Optional colored terminal progress output
- Standalone helper functions (no class instance needed)
- Custom error classes
- Full TypeScript type definitions
- ESM and CommonJS support

## Requirements

- **_FFmpeg_** (this package is a wrapper around it; without FFmpeg it can't do anything for you)
- **_FFprobe_** (ships together with FFmpeg)
- Node.js `>=18`

FFmpeg and FFprobe must be installed and available in your system's `PATH`.

You can verify the installation with:

```bash
ffmpeg -version
ffprobe -version
```

## Installation

```bash
npm install nodemediajs
```

## Basic Usage

`Video` is the **default export** of the package.

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");
```

CommonJS:

```js
const { default: Video } = require("nodemediajs");

const video = new Video("./input.mp4");
```

A `Video` instance stores the input path. Every method validates the file with FFprobe before doing any work, so passing a missing file or a non-video file throws an [`InvalidVideoError`](#error-handling).

### Standalone Functions

If you don't need an instance, the same operations are available as plain functions:

```ts
import {
  isVideo,
  videoToMime,
  videoToAudio,
  trimVideo,
  splitVideo,
} from "nodemediajs";

await videoToMime("./input.mp4", "webm", "./output", {
  logs: false,
  onProgress: () => {},
});

await trimVideo("./input.mp4", 10, 30, "./output", {
  logs: false,
  onProgress: () => {},
});
```

See [API Overview](#standalone-functions-1) for the full list and for default differences.

## Metadata

All metadata methods are asynchronous and run FFprobe under the hood.

> The input must contain a video stream. Audio-only files are rejected with `InvalidVideoError`.

### Video Metadata

```ts
const metadata = await video.videoMeta();

console.log(metadata);
```

Returns:

| Field           | Type     | Description |
| --- | --- | --- |
| `codecName`     | `string` | Codec short name |
| `codecLongName` | `string` | Codec full name |
| `width`         | `number` | Frame width in pixels |
| `height`        | `number` | Frame height in pixels |
| `frameRate`     | `string` | Average frame rate as a ratio |
| `bitrate`       | `number` | Video bitrate in bits per second |
| `aspectRatio`   | `string` | Display aspect ratio |
| `duration`      | `number` | Duration in seconds |

### Audio Metadata

```ts
const audio = await video.audioMeta();

console.log(audio);
```

Returns:

| Field           | Type     | Description                |
| --------------- | -------- | -------------------------- |
| `codecName`     | `string` | Codec short name           |
| `codecLongName` | `string` | Codec full name            |
| `sampleRate`    | `number` | Sample rate in Hz          |
| `channels`      | `number` | Number of audio channels   |
| `bitrate`       | `number` | Audio bitrate              |
| `duration`      | `number` | Audio duration in seconds  |

If the video has no audio stream, the strings are empty and the numbers are `0`.

### Format Metadata

```ts
const format = await video.formatMeta();

console.log(format);
```

Returns:

| Field      | Type     | Description                          |
| ---------- | -------- | ------------------------------------ |
| `name`     | `string` | Container name (for example `mov,mp4,m4a,3gp,3g2,mj2`) |
| `longName` | `string` | Container full name                  |
| `duration` | `number` | Total duration in seconds            |
| `bitrate`  | `number` | Overall bitrate in bits per second   |

### File Metadata

```ts
const file = await video.fileMeta();

console.log(file);
```

Returns:

| Field            | Type     | Description |
| --- | --- | --- |
| `filename`       | `string` | File name with extension |
| `path`           | `string` | Path as it was provided |
| `folder`         | `string` | Containing folder |
| `extension`      | `string` | Extension including the dot (`.mp4`)|
| `size`           | `number` | File size in bytes |
| `createdAt`      | `Date`   | Creation time|
| `updatedAt`      | `Date`   | Last modification time |
| `lastAccessTime` | `Date`   | Last access time |

### Complete Metadata

```ts
const metadata = await video.meta();

console.log(metadata);
```

Returns everything in one object:

```ts
{
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  file: FileMetaData;
  tags: Record<string, string>; // container tags such as title or encoder
}
```

You can also retrieve metadata without creating a `Video` instance:

```ts
const metadata = await Video.meta("./input.mp4");
```

## Video Conversion

Convert a video into another supported video format:

```ts
await video.toMime("webm", "./output");
```

| Parameter     | Type                | Description                                      |
| ------------- | ------------------- | ------------------------------------------------ |
| `type`        | `VideoMimeTypes`    | Target format                                    |
| `destination` | `string`            | Output **folder** (must already exist)           |
| `options`     | `VideoBasicOption`  | Optional. [Logging](#logging) and progress callback |

Supported video formats:

```text
mp4, mkv, webm, avi, mov, mpeg, ogv, flv, m4v, 3gp
```

The library automatically configures the appropriate FFmpeg container and codecs for the selected format.

Things to know:

- `destination` is a **folder**, not a file name. It must exist, otherwise a `PathNotExist` error is thrown. Create it first if needed:

  ```ts
  import { mkdir } from "node:fs/promises";

  await mkdir("./output", { recursive: true });
  ```

- The output file is named `video-<timestamp>.<extension>` (for example `video-1765000000000.webm`).
- The original file is never modified.
- The video is **re-encoded**, so large files can take a while.
- The method resolves with `void`. It does not return the output path.

## Video to Audio

Extract the audio track from a video:

```ts
await video.toAudio("mp3", "./output");
```

| Parameter     | Type               | Description                                      |
| ------------- | ------------------ | ------------------------------------------------ |
| `type`        | `AudioMimeTypes`   | Target audio format                              |
| `destination` | `string`           | Output **folder** (must already exist)           |
| `options`     | `VideoBasicOption` | Optional. [Logging](#logging) and progress callback |

Supported audio formats:

```text
mp3
m4a
wav
flac
ogg
aiff
```

The output file is named `audio-<timestamp>.<extension>`. The video stream is dropped, and audio is encoded at 44.1 kHz stereo (and 192k bitrate for the lossy formats).

## Trimming

Trim a video between two points:

```ts
await video.trim(10, 30, "./output");
```

This creates a new video containing the section between **10 and 30 seconds**.

| Parameter     | Type               | Description                                      |
| ------------- | ------------------ | ------------------------------------------------ |
| `startSecond` | `number`           | Start point in seconds                           |
| `endSecond`   | `number`           | End point in seconds (must be greater than start) |
| `destination` | `string`           | Output **folder** (must already exist)           |
| `options`     | `VideoBasicOption` | Optional                                         |

### Trim From a Specific Point

```ts
await video.trimStart(10, "./output");
```

This keeps the video from 10 seconds until the end.

### Trim Until a Specific Point

```ts
await video.trimEnd(30, "./output");
```

This keeps the video from the beginning until 30 seconds. If the value is larger than the video duration, the whole video is kept.

Things to know:

- Trimming uses FFmpeg **stream copy** (`-c copy`). It is very fast and does not re-encode, but cuts may snap to the nearest keyframe, so they are not guaranteed to be frame-accurate.
- The output keeps the **original file extension** and is named `video-<timestamp>-<random><ext>`.
- Invalid ranges throw `InvalidSecondLimit` (see [Error Handling](#error-handling)).

## Splitting

Split a video at a specific point:

```ts
await video.split(30, "./output");
```

For example, a 60-second video split at 30 seconds produces two video files:

```text
0s  ─────────  30s  ─────────  60s
      part 1          part 2
```

Things to know:

- The split point must be greater than `0` and less than the video duration, otherwise `InvalidSecondLimitStart` is thrown.
- Both parts are created in parallel using stream copy, and keep the original extension.
- The generated paths are printed to the terminal when `logs` is enabled. The method itself resolves with `void`, so if you need the files programmatically, use a dedicated empty destination folder and read it afterwards.

## Progress Tracking

Conversion and processing methods support a progress callback.

```ts
await video.toMime("webm", "./output", {
  logs: false,
  onProgress: (progress) => {
    console.log(progress);
  },
});
```

The callback receives information such as:

```ts
{
  time: number;
  speed: string | undefined;
  size: number;
  status: string | undefined;
  duration: number;
  progress: number;
}
```

| Field      | Description                                                       |
| ---------- | ----------------------------------------------------------------- |
| `time`     | Seconds of media processed so far                                 |
| `speed`    | Processing speed reported by FFmpeg (for example `2.4x`)          |
| `size`     | Output size written so far, in bytes                              |
| `status`   | FFmpeg status (`continue` while running, `end` when finished)     |
| `duration` | Total duration of the **input** video in seconds                  |
| `progress` | A value between `0` and `1`                                       |

For example:

```ts
await video.toAudio("mp3", "./output", {
  logs: false,
  onProgress: (progress) => {
    console.log(`${(Number(progress.progress) * 100).toFixed(2)}%`);
  },
});
```

> The callback parameter is typed as `Record<string, string | number | undefined>`, so wrap numeric fields with `Number(...)` in strict TypeScript.

Things to know:

- For `trim`, `trimStart`, `trimEnd`, and `split`, `progress` is measured against the duration of the **whole input video**, so it may finish below `1` when only part of the video is kept.
- `split` runs two FFmpeg jobs at the same time, so the callback receives updates from both.

## Logging

Processing methods can display terminal progress (a colored progress line with percentage, size, time, and speed).

Pass `{ logs: true }` in the options parameter to turn it on, or `{ logs: false }` to turn it off:

```ts
await video.toMime("mp4", "./output", { logs: true, onProgress: () => {} });
```

Default behavior when the options parameter is **omitted**:

| Call                                                     | Terminal logs |
| -------------------------------------------------------- | ------------- |
| `video.toMime()`, `video.toAudio()`                      | Off           |
| `video.trim()`, `video.trimStart()`, `video.trimEnd()`   | Off           |
| `video.split()`                                          | Off           |
| `videoToMime()`, `videoToAudio()` (standalone functions) | Off        |
| `trimVideo()`, `splitVideo()` (standalone functions)     | Off           |

The progress callback can still be used when terminal logging is disabled.

The options object has this shape:

```ts
type VideoBasicOption = {
  logs: boolean;
  onProgress: (progressData: Record<string, string | number | undefined>) => void;
};
```

## File Operations

The `Video` class also provides common file operations.

### Check Whether a File Exists and Is a Video

```ts
const isVideo = await video.isVideo();
```

Or:

```ts
const isVideo = await Video.isVideo("./input.mp4");
```

Returns `true` only if the path is an existing file with a video stream. It returns `false` for missing files, folders, and non-video files. It throws `FFprobeNotFound` if FFprobe is not installed.

### Rename

```ts
await video.rename("new-video");
```

Pass the new name **without** an extension. The original extension is kept (`input.mp4` becomes `new-video.mp4`). The instance's `input` path is updated.

### Move

```ts
await video.move("./videos");
```

The destination folder is created if it does not exist. The instance's `input` path is updated.

### Copy

```ts
await video.copy("./backup");
```

The destination folder is created if it does not exist. The instance keeps pointing to the original file.

### Delete

```ts
await video.delete();
```

Permanently deletes the file. The instance still holds the old path afterwards, so don't use it for anything else.

Static versions of these operations are also available:

```ts
await Video.rename("./input.mp4", "new-video");

await Video.move("./input.mp4", "./videos");

await Video.copy("./input.mp4", "./backup");

await Video.delete("./input.mp4");
```

> A file with the same name in the target location may be overwritten by `move`, `copy`, and `rename`.

## Error Handling

The package throws custom errors for common failures:

| Error                     | `error.name`       | Thrown when                                                          |
| ------------------------- | ------------------ | -------------------------------------------------------------------- |
| `InvalidVideoError`       | `InvalidVideoError` | The input is not a file, or has no video stream                     |
| `FFprobeNotFound`         | `CommandNotFound`  | FFprobe is not installed or not in `PATH`                            |
| `FFmpegNotFound`          | `CommandNotFound`  | FFmpeg is not installed or not in `PATH`                             |
| `InvalidPath`             | `InvalidPath`      | A path argument (destination) is not a string                        |
| `PathNotExist`            | `PathNotExist`     | The output folder does not exist                                     |
| `InvalidSecond`           | `InvalidSecond`    | A seconds argument is not a number                                   |
| `InvalidSecondLimit`      | `InvalidSecond`    | Trim end is not greater than start (or the trim range is empty)      |
| `InvalidSecondLimitStart` | `InvalidSecond`    | Split point is `<= 0` or not less than the video duration            |
| `FFmpegError`             | `FFmpegError`      | FFmpeg exited with a non-zero code                                   |
| `InvalidMime`             | `InvalidMime`      | An unsupported video or audio format was requested                   |

For example:

```ts
import Video from "nodemediajs";

try {
  const video = new Video("./input.mp4");

  await video.toMime("webm", "./output");
} catch (error) {
  if (error instanceof Error) {
    switch (error.name) {
      case "InvalidVideoError":
        console.error("That file is not a video.");
        break;
      case "CommandNotFound":
        console.error("Install FFmpeg and FFprobe first.");
        break;
      case "PathNotExist":
        console.error("Create the output folder first.");
        break;
      default:
        console.error(error.message);
    }
  }
}
```

> Match errors by `error.name`. The error classes are not exported from the package entry point. Note that `FFprobeNotFound` and `FFmpegNotFound` share the name `CommandNotFound`, and the two `InvalidSecondLimit*` errors share the name `InvalidSecond`.

## Supported Formats

### Video

| Format       | Extension | Video codec  | Audio codec |
| ------------ | --------- | ------------ | ----------- |
| MPEG-4       | `.mp4`    | `libx264`    | `aac`       |
| Matroska     | `.mkv`    | `libx264`    | `aac`       |
| WebM         | `.webm`   | `libvpx-vp9` | `libopus`   |
| AVI          | `.avi`    | `mpeg4`      | `mp3`       |
| QuickTime    | `.mov`    | `libx264`    | `aac`       |
| MPEG         | `.mpeg`   | `mpeg2video` | `mp2`       |
| Ogg Video    | `.ogv`    | `libtheora`  | `libvorbis` |
| Flash Video  | `.flv`    | `flv`        | `mp3`       |
| MPEG-4 Video | `.m4v`    | `libx264`    | `aac`       |
| 3GPP         | `.3gp`    | `h263`       | `aac`       |

> `.3gp` uses H.263, which only supports a small set of fixed frame sizes in FFmpeg. Conversion of videos with other resolutions may fail with an `FFmpegError`.

### Audio

| Format       | Extension | Codec        | Bitrate | Sample rate | Channels |
| ------------ | --------- | ------------ | ------- | ----------- | -------- |
| MP3          | `.mp3`    | `libmp3lame` | 192k    | 44100 Hz    | 2        |
| MPEG-4 Audio | `.m4a`    | `aac`        | 192k    | 44100 Hz    | 2        |
| WAV          | `.wav`    | `pcm_s16le`  | lossless | 44100 Hz   | 2        |
| FLAC         | `.flac`   | `flac`       | lossless | 44100 Hz   | 2        |
| Ogg Vorbis   | `.ogg`    | `libvorbis`  | 192k    | 44100 Hz    | 2        |
| AIFF         | `.aiff`   | `pcm_s16be`  | lossless | 44100 Hz   | 2        |

## API Overview

### `Video`

```ts
new Video(input: string)
```

| Method         | Returns                | Description                              |
| -------------- | ---------------------- | ---------------------------------------- |
| `videoMeta()`  | `Promise<VideoMetaData>`  | Get video stream metadata             |
| `audioMeta()`  | `Promise<AudioMetaData>`  | Get audio stream metadata             |
| `fileMeta()`   | `Promise<FileMetaData>`   | Get file metadata                     |
| `formatMeta()` | `Promise<FormatMetaData>` | Get container/format metadata         |
| `meta()`       | `Promise<MetaData>`       | Get complete metadata                 |
| `isVideo()`    | `Promise<boolean>`        | Check whether the input is a valid video |
| `rename(name)` | `Promise<void>`        | Rename the video                         |
| `move(to)`     | `Promise<void>`        | Move the video                           |
| `copy(to)`     | `Promise<void>`        | Copy the video                           |
| `delete()`     | `Promise<void>`        | Delete the video                         |
| `toMime(type, destination, options?)` | `Promise<void>` | Convert to another video format |
| `toAudio(type, destination, options?)` | `Promise<void>` | Extract/convert audio          |
| `trim(start, end, destination, options?)` | `Promise<void>` | Trim between two timestamps |
| `trimStart(second, destination, options?)` | `Promise<void>` | Trim from a timestamp to the end |
| `trimEnd(second, destination, options?)` | `Promise<void>` | Trim from the beginning to a timestamp |
| `split(second, destination, options?)` | `Promise<void>` | Split a video at a timestamp |

Static methods: `Video.meta(path)`, `Video.isVideo(path)`, `Video.rename(path, name)`, `Video.move(path, to)`, `Video.copy(path, to)`, `Video.delete(path)`.

### Standalone Functions

| Function                                                  | Description                           |
| --------------------------------------------------------- | ------------------------------------- |
| `isVideo(input)`                                          | Check whether the input is a valid video |
| `videoToMime(input, type, destination, options?)`         | Convert to another video format       |
| `videoToAudio(input, type, destination, options?)`        | Extract/convert audio                 |
| `trimVideo(input, startSecond, endSecond, destination, options?)` | Trim between two timestamps   |
| `splitVideo(input, second, destination, options?)`        | Split a video at a timestamp          |

`videoToMime` and `videoToAudio` have terminal logging **enabled** by default. See [Logging](#logging).

### Types

The following types are exported for TypeScript users:

```ts
import type {
  VideoMetaData,
  AudioMetaData,
  FormatMetaData,
  FileMetaData,
  MetaData,
  VideoMimeTypes,
  AudioMimeTypes,
  VideoFormatConfig,
  AudioFormatConfig,
} from "nodemediajs";
```

## How It Works

The package uses:

- **FFprobe** for inspecting media files and extracting metadata.
- **FFmpeg** for video conversion, audio conversion, trimming, and splitting.
- **Node.js filesystem APIs** for file management.

The library handles the FFmpeg command construction and exposes a higher-level API so applications can perform common video operations without manually constructing FFmpeg arguments.

Every processing call follows the same flow:

1. Verify that the input is a real video file (FFprobe).
2. Verify that the output folder exists and that FFmpeg is installed.
3. Build the FFmpeg arguments for the requested operation.
4. Run FFmpeg with `-progress pipe:1` and parse its progress output into the callback and the optional terminal display.
5. Resolve when FFmpeg exits with code `0`, or reject with `FFmpegError` otherwise.

## Development

Clone the repository:

```bash
git clone https://github.com/abdu-selam/multi-media.git
cd multi-media
```

Install dependencies:

```bash
npm install
```

Build the package:

```bash
npm run build
```

The compiled package is generated in the `dist` directory (ESM `.mjs`, CommonJS `.cjs`, and type declarations).

Available scripts:

| Script          | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Run the entry file in watch mode with `tsx`        |
| `npm run build` | Build the package with `tsdown`                    |
| `npm run check` | Type-check the project without emitting files      |

### Project Structure

```text
multi-media/
├── src/
│   ├── index.ts                # Package entry point
│   ├── core/
│   │   ├── index.ts
│   │   └── video/
│   │       ├── Video.ts        # Video class
│   │       └── statics.ts      # Standalone helper functions
│   ├── comands/
│   │   ├── checking.ts         # isVideo and FFmpeg/FFprobe availability checks
│   │   └── excute.ts           # FFprobe and FFmpeg command runners
│   ├── data/
│   │   └── mimeTypes.ts        # Format configs and FFmpeg argument builders
│   ├── errors/
│   │   └── video.error.ts      # Custom error classes
│   ├── types/
│   │   └── video.types.ts      # TypeScript types and interfaces
│   └── utils/                  # File, terminal, validation, and formatting helpers
├── tsdown.config.ts
├── tsconfig.json
├── package.json
├── LICENSE
└── README.md
```

## License

This project is licensed under the MIT License.

See the [LICENSE](./LICENSE) file for details.

## Author

**Abduselam Awel**

GitHub: https://github.com/abdu-selam

## Repository

https://github.com/abdu-selam/multi-media

If you find the package useful, consider giving the repository a star (⭐).