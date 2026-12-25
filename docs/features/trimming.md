# Video Trimming

`nodemediajs` lets you cut unwanted sections from video files using FFmpeg.

You can extract a section by specifying a start and end time, remove the beginning of a video, or remove everything after a specific timestamp. Each method creates a new file and returns its path.

## Getting Started

Make sure [FFmpeg and FFprobe](https://ffmpeg.org/download.html) are installed and available in your system's `PATH`, then install the package:

```bash
npm install nodemediajs
```

Import the `Video` class and create an instance with your input video path.

```ts
import { Video } from "nodemediajs";

const video = new Video("./input.mp4");
```

The examples below assume that the `./output` directory already exists. See [Making Directory Recursively](#making-directory-recursively) if it does not.

## Trim a Specific Section

Use `trim()` to extract a section of a video by specifying its start and end timestamps.

```ts
const output = await video.trim(10, 30, "./output");

console.log("Trimmed video:", output);
```

This example extracts the section between 10 and 30 seconds, so the resulting video is approximately 20 seconds long.

### Method Syntax

```ts
video.trim(start, end, destination, options?)
```

### Parameters

| Parameter     | Type              | Description                   |
| ------------- | ----------------- | ----------------------------- |
| `start`       | `number`          | Starting timestamp in seconds |
| `end`         | `number`          | Ending timestamp in seconds   |
| `destination` | `string`          | Output directory              |
| `options`     | `VideoTrimOption` | Optional trimming settings    |

## Trim From the Beginning

Use `trimStart()` to remove the beginning of a video and keep the remaining content.

```ts
const output = await video.trimStart(15, "./output");

console.log("Trimmed video:", output);
```

This example removes the first 15 seconds and keeps the video from that point until the end.

### Method Syntax

```ts
video.trimStart(second, destination, options?)
```

### Parameters

| Parameter     | Type              | Description                                      |
| ------------- | ----------------- | ------------------------------------------------ |
| `second`      | `number`          | Timestamp where the remaining video should start |
| `destination` | `string`          | Output directory                                 |
| `options`     | `VideoTrimOption` | Optional trimming settings                       |

## Trim From the End

Use `trimEnd()` to keep the beginning of a video and remove everything after a specified timestamp.

```ts
const output = await video.trimEnd(45, "./output");

console.log("Trimmed video:", output);
```

This example keeps the video from the beginning up to the 45-second mark.

### Method Syntax

```ts
video.trimEnd(second, destination, options?)
```

### Parameters

| Parameter     | Type              | Description                          |
| ------------- | ----------------- | ------------------------------------ |
| `second`      | `number`          | Timestamp where the video should end |
| `destination` | `string`          | Output directory                     |
| `options`     | `VideoTrimOption` | Optional trimming settings           |

## Stream Copy Mode

By default, trimming re-encodes the video and audio streams.

You can enable stream copy mode using the `copy` option.

```ts
const output = await video.trim(10, 30, "./output", {
  copy: true,
});
```

When `copy` is enabled, FFmpeg copies the existing streams instead of re-encoding them. This makes trimming significantly faster.

:::warning
Stream copy mode may not cut at the exact requested timestamp because it depends on the available keyframes.
:::

## Custom Output Filename

You can specify a custom filename using the `name` option. If you omit it, a filename is generated for you.

```ts
const output = await video.trim(10, 30, "./output", {
  name: "my-trimmed-video",
});

console.log(output);
```

The extension is set automatically. It matches the input format, or `.mp4` if the input format is not supported.

## Overwrite Existing File

By default, `nodemediajs` overwrites a file that already exists at the output path. Set `overwrite` to `false` to prevent this. An error is then thrown if the file exists.

```ts
const output = await video.trim(10, 30, "./output", {
  name: "my-trimmed-video",
  overwrite: false,
});

console.log(output);
```

## Making Directory Recursively

`nodemediajs` throws an error if the output directory does not exist. Set `mkdir` to `true` to create it, including any missing parent directories.

```ts
const output = await video.trim(10, 30, "./output", {
  mkdir: true,
});

console.log(output);
```

## Timeout For Process

Use `timeout` (in milliseconds) to terminate the process if it runs too long.

```ts
const output = await video.trim(10, 30, "./output", {
  timeout: 60000, // 60 seconds
});

console.log(output);
```

## Abortion Signal

Pass an `AbortSignal` to cancel the process.

```ts
const controller = new AbortController();
const { signal } = controller;

setTimeout(() => {
  controller.abort();
}, 60000);

const output = await video.trim(10, 30, "./output", {
  signal,
});

console.log(output);
```

## Track Trimming Progress

You can monitor the trimming process using the `onProgress` callback.

```ts
const output = await video.trim(10, 30, "./output", {
  onProgress: (progress) => {
    const percentage = Math.round(progress.progress * 100);

    console.log(`Trimming: ${percentage}%`);
    console.log("Time:", progress.time);
    console.log("Speed:", progress.speed);
    console.log("Status:", progress.status);
  },
});
```

The callback receives information about the FFmpeg process:

| Property   | Description                            |
| ---------- | -------------------------------------- |
| `time`     | Current processing time                |
| `duration` | Duration of the output being processed |
| `progress` | Processing progress from `0` to `1`    |
| `size`     | Current output size                    |
| `frame`    | Current processed frame                |
| `fps`      | Processing frame rate                  |
| `bitrate`  | Current bitrate                        |
| `speed`    | Processing speed                       |
| `status`   | Processing status: `continue` or `end` |

## Complete Example

The following example uses stream copy mode, sets a custom filename, supports cancellation with `Ctrl+C`, and tracks progress.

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

## Method Reference

### Available Methods

| Method                                     | Description                 |
| ------------------------------------------ | --------------------------- |
| `trim(start, end, destination, options?)`  | Extracts a specific section |
| `trimStart(second, destination, options?)` | Removes the beginning       |
| `trimEnd(second, destination, options?)`   | Removes the ending          |

All three methods return a `Promise<string>` that resolves to the path of the generated video file.

### VideoTrimOption

| Option       | Type          | Default        | Description                             |
| ------------ | ------------- | -------------- | --------------------------------------- |
| `name`       | `string`      | Auto-generated | Custom output filename                  |
| `copy`       | `boolean`     | `false`        | Enables stream copy mode                |
| `overwrite`  | `boolean`     | `true`         | Controls whether existing files are replaced |
| `mkdir`      | `boolean`     | `false`        | Creates the output directory recursively |
| `timeout`    | `number`      | None           | Process timeout in milliseconds         |
| `signal`     | `AbortSignal` | None           | Signal used to abort the process        |
| `onProgress` | `function`    | None           | Callback for tracking progress          |

## Validation Rules

`nodemediajs` validates the input before processing.

- The start timestamp must be a non-negative number.
- The end timestamp must be greater than the start timestamp.
- The end timestamp cannot exceed the video duration.
- `trimStart()` requires a timestamp smaller than the video duration.
- `trimEnd()` requires a timestamp greater than zero and no greater than the video duration.
- The destination directory must exist, unless `mkdir` is `true`.
- The input file must be a valid video file.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's `PATH`.
- The input file must be a valid video file.
- Stream copy mode is faster but may not provide frame-accurate cuts.
- Re-encoding is used by default when `copy` is not enabled.

For more information about trimming options and method signatures, see the [API Reference](/api/).