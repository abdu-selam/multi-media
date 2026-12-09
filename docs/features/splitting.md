# Video Splitting

`nodemediajs` allows you to split a video into two separate parts using FFmpeg.

You can specify a timestamp, and the package will divide the original video into two files: one containing the content before the timestamp and the other containing the remaining content.

## Getting Started

Import the `Video` class and create an instance with your input video path.

```ts
import Video from "nodemediajs";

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
  nameV2: "main-content"
});

console.log(outputs);
```

This creates two output files with the specified names in the destination directory.

## Stream Copy Mode

By default, splitting re-encodes the video and audio streams.

You can enable stream copy mode using the `copy` option.

```ts
const outputs = await video.split(30, "./output", {
  copy: true
});

console.log(outputs);
```

When enabled, FFmpeg copies the existing streams instead of re-encoding them.

This can make the splitting process significantly faster.

::: warning
Stream copy mode may not produce an exact cut at the requested timestamp because it depends on available keyframes.
:::

## Track Splitting Progress

One useful feature of `nodemediajs` is that you can track the progress of both output files independently.

Use `onProgressV1` for the first part and `onProgressV2` for the second part.

```ts
const outputs = await video.split(30, "./output", {
  onProgressV1: (progress) => {
    console.log(
      "First part:",
      Math.round(progress.progress * 100),
      "%"
    );
  },

  onProgressV2: (progress) => {
    console.log(
      "Second part:",
      Math.round(progress.progress * 100),
      "%"
    );
  }
});
```

Both callbacks receive progress information from their respective FFmpeg processing operations.

Available properties include:

| Property | Description |
|---|---|
| `time` | Current processing time |
| `duration` | Total processing duration |
| `progress` | Processing progress from `0` to `1` |
| `size` | Current output size |
| `frame` | Current processed frame |
| `fps` | Processing frame rate |
| `bitrate` | Current bitrate |
| `speed` | Processing speed |
| `status` | Processing status: `continue` or `end` |

## Parallel Processing

`nodemediajs` processes both video segments simultaneously using `Promise.all()`.

This means the first and second parts are processed concurrently rather than waiting for one to finish before starting the other.

Each segment also has its own progress callback and output filename.

## Complete Example

The following example splits a video at 45 seconds, assigns custom filenames, and tracks the progress of both operations.

```ts
import Video from "nodemediajs";

async function splitVideo() {
  try {
    const video = new Video("./input.mp4");

    const outputs = await video.split(45, "./output", {
      nameV1: "video-part-1",
      nameV2: "video-part-2",

      copy: false,

      onProgressV1: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Part 1: ${percentage}%`);
      },

      onProgressV2: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Part 2: ${percentage}%`);
      }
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
| `destination` | `string` | Existing directory where both files will be saved |
| `options` | `VideoSplitOption` | Optional splitting settings |

### VideoSplitOption

The `split()` method accepts an optional `VideoSplitOption` object.

| Option | Type | Description |
|---|---|---|
| `nameV1` | `string` | Custom filename for the first part |
| `nameV2` | `string` | Custom filename for the second part |
| `copy` | `boolean` | Enables stream copy mode |
| `onProgressV1` | `function` | Progress callback for the first part |
| `onProgressV2` | `function` | Progress callback for the second part |

**Returns:**

`Promise<string[]>` – Resolves to an array containing the generated file paths:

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
- The destination directory must already exist.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's PATH.
- Both output files are processed concurrently.
- Stream copy mode is faster but may not provide frame-accurate splitting.
- Both output files use the same video format as the configured input-processing operation.

For more information about splitting options and method signatures, see the [API Reference](/api/).