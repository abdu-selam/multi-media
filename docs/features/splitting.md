# Video Splitting

`nodemediajs` allows you to split a video into two separate parts using FFmpeg.

You can specify a timestamp, and the package will divide the original video into two files: one containing the content before the timestamp and the other containing the remaining content.

## Getting Started

Import the `Video` class and create an instance with your input video path.

```ts
import { Video } from "nodemediajs";

const video = new Video("./input.mp4");
```

## Basic Video Splitting

Use the `split()` method to divide a video at a specific timestamp.

```ts
const outputs = await video.split(30, "./output");

console.log("First part:", outputs[0]);
console.log("Second part:", outputs[1]);
```

In this example, the video is split at 30 seconds:

- **First part:** Contains the video from the beginning up to 30 seconds.
- **Second part:** Contains the remaining video after 30 seconds.

The method returns an array containing the paths of both generated files.

## Custom Output Filenames

You can specify separate filenames for the two output files using `nameV1` and `nameV2`.

```ts
const outputs = await video.split(30, "./output", {
  nameV1: "intro",
  nameV2: "main-content",
});

console.log(outputs);
```

This creates two output files with the specified names in the destination directory.

## Stream Copy Mode

By default, splitting re-encodes the video and audio streams.

You can enable stream copy mode using the `copy` option.

```ts
const outputs = await video.split(30, "./output", {
  copy: true,
});

console.log(outputs);
```

When enabled, FFmpeg copies the existing streams instead of re-encoding them.

This can make the splitting process significantly faster.

:::warning
Stream copy mode may not produce an exact cut at the requested timestamp because it depends on available keyframes.
:::

## Overwrite Existing File

By default, `nodemediajs` overwrites existing files in the destination. Set `overwrite` to `false` to prevent this. An error is then thrown if either output file already exists.

```ts
const outputs = await video.split(30, "./output", {
  nameV1: "intro",
  nameV2: "main-content",
  overwrite: false,
});

console.log(outputs);
```

## Making Directory Recursively

`nodemediajs` throws an error if the output directory does not exist. Set `mkdir` to `true` to create it, including any missing parent directories.

```ts
const outputs = await video.split(30, "./output", {
  mkdir: true,
});

console.log(outputs);
```

## Timeout For Process

Use `timeout` (in milliseconds) to terminate a process that runs too long. The limit applies to each of the two FFmpeg processes.

```ts
const outputs = await video.split(30, "./output", {
  timeout: 60000, // 60 seconds
});

console.log(outputs);
```

## Abortion Signal

Pass an `AbortSignal` to cancel splitting. Aborting stops both processes.

```ts
const controller = new AbortController();
const { signal } = controller;

setTimeout(() => {
  controller.abort();
}, 60000);

const outputs = await video.split(30, "./output", {
  signal,
});

console.log(outputs);
```

## Track Splitting Progress

One useful feature of `nodemediajs` is that you can track the progress of both output files independently.

Use `onProgressV1` for the first part and `onProgressV2` for the second part.

```ts
const outputs = await video.split(30, "./output", {
  onProgressV1: (progress) => {
    console.log("First part:", Math.round(progress.progress * 100), "%");
  },
  onProgressV2: (progress) => {
    console.log("Second part:", Math.round(progress.progress * 100), "%");
  },
});
```

Both callbacks receive progress information from their respective FFmpeg processing operations.

Available properties include:

| Property | Description |
|---|---|
| `time` | Current processing time |
| `duration` | Duration of the part being processed |
| `progress` | Processing progress from `0` to `1` |
| `size` | Current output size |
| `frame` | Current processed frame |
| `fps` | Processing frame rate |
| `bitrate` | Current bitrate |
| `speed` | Processing speed |
| `status` | Processing status: `continue` or `end` |

## Parallel Processing

`nodemediajs` processes both video segments concurrently using `Promise.allSettled()`, so it waits for both processes to finish, even if one of them fails.

If either part fails, the part that succeeded is deleted and a `SplitFFmpegError` is thrown. You get both files or an error, never a partial result.

Each segment also has its own progress callback and output filename.

## Complete Example

The following example splits a video at 45 seconds, assigns custom filenames, supports cancellation with `Ctrl+C`, and tracks the progress of both operations.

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

## Method Reference

### `split()`

Splits the input video into two separate files at the specified timestamp.

**Syntax:**

```ts
video.split(second, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `second` | `number` | Timestamp in seconds where the video should be split |
| `destination` | `string` | Directory where both files will be saved |
| `options` | `VideoSplitOption` | Optional splitting settings |

### VideoSplitOption

The `split()` method accepts an optional `VideoSplitOption` object.

| Option | Type | Default | Description |
|---|---|---|---|
| `nameV1` | `string` | Auto-generated | Custom filename for the first part |
| `nameV2` | `string` | Auto-generated | Custom filename for the second part |
| `copy` | `boolean` | `false` | Enables stream copy mode |
| `overwrite` | `boolean` | `true` | Controls whether existing files are replaced |
| `mkdir` | `boolean` | `false` | Creates the output directory recursively |
| `timeout` | `number` | None | Timeout in milliseconds for each process |
| `signal` | `AbortSignal` | None | Signal used to abort splitting |
| `onProgressV1` | `function` | None | Progress callback for the first part |
| `onProgressV2` | `function` | None | Progress callback for the second part |

**Returns:**

`Promise<string[]>` resolves to an array containing the generated file paths:

```ts
[
  "path/to/video-part-1.mp4",
  "path/to/video-part-2.mp4"
]
```

## Validation Rules

`nodemediajs` validates the splitting timestamp before processing.

- The timestamp must be a positive number.
- The timestamp must be smaller than the video duration.
- The input file must be a valid video file.
- The destination directory must exist, unless `mkdir` is `true`.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's PATH.
- Both output files are processed concurrently.
- Stream copy mode is faster but may not provide frame-accurate splitting.
- Both output files use the input video's format, or `.mp4` if that format is not supported.

For more information about splitting options and method signatures, see the [API Reference](/api/).