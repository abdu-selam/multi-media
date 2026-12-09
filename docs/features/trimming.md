# Video Trimming

`nodemediajs` allows you to cut unwanted sections from video files using FFmpeg.

You can trim a video by specifying a start and end time, remove content from the beginning, or remove content after a specific timestamp.

## Getting Started

Import the `Video` class and create an instance with your input video path.

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");
```

## Trim a Specific Section

Use `trim()` to extract a section of a video by specifying its start and end timestamps.

```ts
const output = await video.trim(10, 30, "./output");

console.log("Trimmed video:", output);
```

This example extracts the section between 10 and 30 seconds.

The resulting video contains approximately 20 seconds of footage.

### Method Syntax

```ts
video.trim(start, end, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `start` | `number` | Starting timestamp in seconds |
| `end` | `number` | Ending timestamp in seconds |
| `destination` | `string` | Existing output directory |
| `options` | `VideoTrimOption` | Optional trimming settings |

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

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `second` | `number` | Timestamp where the remaining video should start |
| `destination` | `string` | Existing output directory |
| `options` | `VideoTrimOption` | Optional trimming settings |

## Trim From the End

Use `trimEnd()` to keep the beginning of a video and remove everything after a specified timestamp.

```ts
const output = await video.trimEnd(45, "./output");

console.log("Trimmed video:", output);
```

This example keeps the video from the beginning up to 45 seconds.

### Method Syntax

```ts
video.trimEnd(second, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `second` | `number` | Timestamp where the video should end |
| `destination` | `string` | Existing output directory |
| `options` | `VideoTrimOption` | Optional trimming settings |

## Stream Copy Mode

By default, trimming re-encodes the video and audio streams.

You can enable stream copy mode using the `copy` option.

```ts
const output = await video.trim(10, 30, "./output", {
  copy: true
});
```

When `copy` is enabled, FFmpeg copies the existing streams instead of re-encoding them.

This can make trimming significantly faster because it avoids the encoding process.

:::warning
Stream copy mode may not cut at the exact requested timestamp because it depends on available keyframes.
:::

## Custom Output Filename

You can specify a custom filename using the `name` option.

```ts
const output = await video.trim(10, 30, "./output", {
  name: "my-trimmed-video"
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
  }
});
```

The callback provides information about the FFmpeg processing process.

Some available properties include:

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

## Complete Example

The following example trims a video, uses stream copy mode, sets a custom filename, and tracks progress.

```ts
import Video from "nodemediajs";

async function trimVideo() {
  try {
    const video = new Video("./input.mp4");

    const output = await video.trim(10, 30, "./output", {
      name: "my-trimmed-video",
      copy: false,
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Trimming: ${percentage}%`);
      }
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

| Method | Description |
|---|---|
| `trim(start, end, destination, options?)` | Extracts a specific section |
| `trimStart(second, destination, options?)` | Removes the beginning |
| `trimEnd(second, destination, options?)` | Removes the ending |

### VideoTrimOption

The trimming methods accept an optional `VideoTrimOption` object.

| Option | Type | Description |
|---|---|---|
| `name` | `string` | Custom output filename |
| `copy` | `boolean` | Enables stream copy mode |
| `onProgress` | `function` | Callback for tracking trimming progress |

**Returns:**

All three methods return `Promise<string>`, which resolves to the generated output video file path.

## Validation Rules

`nodemediajs` validates trimming timestamps before processing.

- The start timestamp must be a non-negative number.
- The end timestamp must be greater than the start timestamp.
- The end timestamp cannot exceed the video duration.
- `trimStart()` requires a timestamp smaller than the video duration.
- `trimEnd()` requires a timestamp greater than zero and no greater than the video duration.
- The destination directory must already exist.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's PATH.
- The input file must be a valid video file.
- Stream copy mode is faster but may not provide frame-accurate cuts.
- Re-encoding is used by default when `copy` is not enabled.

For more information about trimming options and method signatures, see the [API Reference](/api/).