# Progress Tracking

`nodemediajs` provides progress callbacks that allow you to monitor media processing operations in real time.

You can track the progress of video conversion, audio extraction, trimming, and splitting without waiting for the operation to finish.

## How Progress Tracking Works

Processing methods accept an `onProgress` callback through their options.

The callback receives an object containing information about the current FFmpeg operation, including processing time, percentage, speed, and status.

```ts
onProgress: (progress) => {
  console.log(progress);
};
```

## Basic Example

Here is an example of tracking video conversion progress.

```ts
import { Video } from "nodemediajs";

async function convertVideo() {
  const video = new Video("./input.mp4");

  const output = await video.toMime("mp4", "./output", {
    onProgress: (progress) => {
      console.log(progress);
    },
  });

  console.log("Completed:", output);
}

convertVideo();
```

## Progress Properties

The progress callback provides an object containing the following properties:

| Property   | Type     | Description                             |
| ---------- | -------- | --------------------------------------- |
| `time`     | `number` | Current processing time                 |
| `duration` | `number` | Total media duration                    |
| `progress` | `number` | Processing progress between `0` and `1` |
| `size`     | `number` | Current output size                     |
| `frame`    | `number` | Number of processed frames              |
| `fps`      | `number` | Current processing frame rate           |
| `bitrate`  | `string` | Current processing bitrate              |
| `speed`    | `string` | Current processing speed                |
| `status`   | `string` | Processing status: `continue` or `end`  |

Some properties may be unavailable during certain processing stages.

## Display Progress Percentage

The `progress` property represents the processing percentage as a value between `0` and `1`.

Multiply it by `100` to display a percentage.

```ts
onProgress: (progress) => {
  const percentage = Math.round(progress.progress * 100);

  console.log(`Progress: ${percentage}%`);
};
```

For example:

| Progress Value | Percentage |
| -------------- | ---------- |
| `0.25`         | 25%        |
| `0.50`         | 50%        |
| `0.75`         | 75%        |
| `1`            | 100%       |

## Monitor Processing Status

The `status` property indicates whether FFmpeg is still processing or has finished.

It supports two values:

- `continue` – Processing is still running.
- `end` – Processing has finished.

```ts
onProgress: (progress) => {
  if (progress.status === "continue") {
    console.log("Processing...");
  }

  if (progress.status === "end") {
    console.log("Processing finished!");
  }
};
```

## Track Multiple Operations

Progress tracking is supported by several methods in `nodemediajs`.

### Video Conversion

```ts
await video.toMime("mp4", "./output", {
  onProgress: (progress) => {
    console.log("Conversion:", progress.progress * 100, "%");
  },
});
```

### Audio Extraction

```ts
await video.toAudio("mp3", "./output", {
  onProgress: (progress) => {
    console.log("Extraction:", progress.progress * 100, "%");
  },
});
```

### Video Trimming

```ts
await video.trim(10, 30, "./output", {
  onProgress: (progress) => {
    console.log("Trimming:", progress.progress * 100, "%");
  },
});
```

### Video Splitting

Splitting provides separate callbacks for both output files.

```ts
await video.split(30, "./output", {
  onProgressV1: (progress) => {
    console.log("Part 1:", progress.progress * 100, "%");
  },

  onProgressV2: (progress) => {
    console.log("Part 2:", progress.progress * 100, "%");
  },
});
```

## Complete Example

The following example displays conversion progress, processing speed, and status.

```ts
import { Video } from "nodemediajs";

async function convertVideo() {
  try {
    const video = new Video("./input.mp4");

    console.log("Starting conversion...");

    const output = await video.toMime("webm", "./output", {
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log({
          percentage: `${percentage}%`,
          time: progress.time,
          speed: progress.speed,
          bitrate: progress.bitrate,
          status: progress.status,
        });
      },
    });

    console.log("Conversion completed:", output);
  } catch (error) {
    console.error("Conversion failed:", error);
  }
}

convertVideo();
```

## Important Notes

- Progress information is provided through callbacks.
- Progress values range from `0` to `1`, not `0` to `100`.
- Splitting uses two independent progress callbacks because both segments are processed separately.
- Progress updates depend on FFmpeg output and processing activity.
- The processing method's returned promise resolves with its output path or paths after successful completion.
- Progress callbacks do not replace error handling. Use `try...catch` to handle processing failures.

For more information about callback types and processing options, see the [Processing Options](./processing-options) and [API Reference](/api/) sections.
