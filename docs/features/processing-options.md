# Processing Options

`nodemediajs` provides optional configuration objects that allow you to customize media processing operations.

These options let you specify output filenames, monitor processing progress, and control whether FFmpeg re-encodes media streams or copies them directly.

## Overview

Different processing methods support different option types.

| Option Type                | Used By                                                    |
| -------------------------- | ---------------------------------------------------------- |
| `VideoOption`              | `toMime()` and `toAudio()` methods                         |
| `VideoExtendedOption`      | `videoToMime()` and `videoToAudio()` stand alone functions |
| `VideoTrimOption`          | `trim()`, `trimStart()`, and `trimEnd()` methods           |
| `VideoTrimExtendedOption`  | `trimVideo()` Stand alone function                         |
| `VideoSplitOption`         | `split() method`                                           |
| `VideoSplitExtendedOption` | `splitVideo()` Stand alone function                        |

## VideoOption

`VideoOption` provides basic configuration options for video conversion and audio extraction.

### Available Properties

| Property     | Type          | Default        | Description                               |
| ------------ | ------------- | -------------- | ----------------------------------------- |
| `name`       | `string`      | Auto generated | Custom output filename                    |
| `overwrite`  | `boolean`     | `true`         | Whether to overwrite existing files       |
| `mkdir`      | `boolean`     | `false`        | Create directories recursively if needed  |
| `timeout`    | `number`      | None           | Timeout for the extraction process (ms)   |
| `signal`     | `AbortSignal` | None           | Signal to abort the extraction process    |
| `onProgress` | `function`    | None           | Callback for tracking extraction progress |

### Example

```ts
import { Video } from "nodemediajs";

async function extractAudio() {
  const controller = new AbortController();
  const signal = controller.signal;

  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio("mp3", "./output", {
      name: "my-audio",
      mkdir: true,
      timeout: 60000, // 60 seconds
      signal,
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Extraction: ${percentage}%`);
      },
    });

    console.log("Audio extraction completed:", output);
  } catch (error) {
    console.error("Audio extraction failed:", error);
  }
}

extractAudio();
```

The same options can be used with `toAudio()`.

## VideoExtendedOption

> Extends all properties of `VideoOption` and add excutePath option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## VideoTrimOption

`VideoTrimOption` provides additional configuration for video trimming operations.

It extends the basic processing capabilities with a stream-copy option.

### Available Properties

| Property     | Type          | Default        | Description                                  |
| ------------ | ------------- | -------------- | -------------------------------------------- |
| `name`       | `string`      | Auto-generated | Custom output filename                       |
| `copy`       | `boolean`     | `false`        | Enables stream copy mode                     |
| `overwrite`  | `boolean`     | `true`         | Controls whether existing files are replaced |
| `mkdir`      | `boolean`     | `false`        | Creates the output directory recursively     |
| `timeout`    | `number`      | None           | Process timeout in milliseconds              |
| `signal`     | `AbortSignal` | None           | Signal used to abort the process             |
| `onProgress` | `function`    | None           | Callback for tracking progress               |

### Example

```ts
import { Video } from "nodemediajs";

async function trimVideo() {
  const controller = new AbortController();
  process.once("SIGINT", () => controller.abort());

  try {
    const video = new Video("./input.mp4");

    const output = await video.trim(10, 30, "./output", {
      name: "my-trimmed-video",
      copy: true,
      mkdir: true,
      overwrite: true,
      signal: controller.signal,
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Trimming: ${percentage}%`);
      },
    });

    console.log("Trimming completed:", output);
  } catch (error) {
    console.error("Trimming failed:", error);
  }
}

trimVideo();
```

### The `copy` Option

The `copy` option controls how FFmpeg handles media streams during trimming.

| Value   | Behavior                                    |
| ------- | ------------------------------------------- |
| `true`  | Copies existing streams without re-encoding |
| `false` | Re-encodes the video and audio streams      |

When stream copying is enabled, processing is generally faster. However, cuts may not be frame-accurate because they depend on available keyframes.

If you omit `copy`, the default behavior is re-encoding.

## VideoTrimExtendedOption

> Extends all properties of `VideoTrimOption` and add excutePath option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## VideoSplitOption

`VideoSplitOption` provides configuration options for splitting a video into two separate files.

It supports individual filenames and progress callbacks for each output.

### Available Properties

| Property       | Type          | Default        | Description                                  |
| -------------- | ------------- | -------------- | -------------------------------------------- |
| `nameV1`       | `string`      | Auto-generated | Custom filename for the first part           |
| `nameV2`       | `string`      | Auto-generated | Custom filename for the second part          |
| `copy`         | `boolean`     | `false`        | Enables stream copy mode                     |
| `overwrite`    | `boolean`     | `true`         | Controls whether existing files are replaced |
| `mkdir`        | `boolean`     | `false`        | Creates the output directory recursively     |
| `timeout`      | `number`      | None           | Timeout in milliseconds for each process     |
| `signal`       | `AbortSignal` | None           | Signal used to abort splitting               |
| `onProgressV1` | `function`    | None           | Progress callback for the first part         |
| `onProgressV2` | `function`    | None           | Progress callback for the second part        |

### Example

```ts
import { Video } from "nodemediajs";

async function splitVideo() {
  const controller = new AbortController();
  process.once("SIGINT", () => controller.abort());

  try {
    const video = new Video("./input.mp4");

    const outputs = await video.split(45, "./output", {
      nameV1: "video-part-1",
      nameV2: "video-part-2",
      copy: false,
      mkdir: true,
      overwrite: false,
      signal: controller.signal,
      onProgressV1: (progress) => {
        console.log(`Part 1: ${Math.round(progress.progress * 100)}%`);
      },
      onProgressV2: (progress) => {
        console.log(`Part 2: ${Math.round(progress.progress * 100)}%`);
      },
    });

    console.log("Splitting completed!");
    console.log("First part:", outputs[0]);
    console.log("Second part:", outputs[1]);
  } catch (error) {
    console.error("Splitting failed:", error);
  }
}

splitVideo();
```

## VideoSplitExtendedOption

> Extends all properties of `VideoSplitOption` and add excutePath option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## Custom Output Filenames

All three option types support custom output filenames.

For conversion, extraction, and trimming, use `name`.

For splitting, use `nameV1` and `nameV2` to specify separate filenames for both output files.

If you don't provide custom names, `nodemediajs` generates filenames automatically.

## Progress Callback

All processing option types provide progress callbacks.

The callback receives an object containing processing information.

```ts
onProgress: (progress) => {
  console.log("Progress:", progress.progress);
  console.log("Time:", progress.time);
  console.log("Duration:", progress.duration);
  console.log("Speed:", progress.speed);
  console.log("Status:", progress.status);
};
```

For splitting, use `onProgressV1` and `onProgressV2` instead.

See [Progress Tracking](./progress-tracking) for a complete explanation of progress properties and examples.

## Important Notes

- All processing options are optional.
- Output directories must already exist.
- Custom filenames do not replace the destination directory.
- Stream copying is available for trimming and splitting.
- Progress callbacks report FFmpeg processing information.
- The default behavior for trimming and splitting is re-encoding when `copy` is omitted or set to `false`.

For detailed method signatures and parameter types, see the [API Reference](/api/).
