# Processing Options

`nodemediajs` provides optional configuration objects that allow you to customize media processing operations.

These options let you specify output filenames, monitor processing progress, and control whether FFmpeg re-encodes media streams or copies them directly.

## Overview

Different processing methods support different option types.

| Option Type | Used By |
|---|---|
| `VideoOption` | `toMime()` and `toAudio()` |
| `VideoTrimOption` | `trim()`, `trimStart()`, and `trimEnd()` |
| `VideoSplitOption` | `split()` |

## VideoOption

`VideoOption` provides basic configuration options for video conversion and audio extraction.

### Available Properties

| Property | Type | Description |
|---|---|---|
| `name` | `string` | Custom output filename |
| `onProgress` | `function` | Callback for tracking processing progress |

### Example

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");

const output = await video.toMime("mp4", "./output", {
  name: "converted-video",

  onProgress: (progress) => {
    console.log(
      "Progress:",
      Math.round(progress.progress * 100),
      "%"
    );
  }
});

console.log(output);
```

The same options can be used with `toAudio()`.

## VideoTrimOption

`VideoTrimOption` provides additional configuration for video trimming operations.

It extends the basic processing capabilities with a stream-copy option.

### Available Properties

| Property | Type | Description |
|---|---|---|
| `name` | `string` | Custom output filename |
| `copy` | `boolean` | Enables stream copy mode |
| `onProgress` | `function` | Callback for tracking trimming progress |

### Example

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");

const output = await video.trim(10, 30, "./output", {
  name: "trimmed-video",
  copy: true,

  onProgress: (progress) => {
    console.log(
      "Trimming:",
      Math.round(progress.progress * 100),
      "%"
    );
  }
});

console.log(output);
```

### Understanding the `copy` Option

The `copy` option controls how FFmpeg handles media streams during trimming.

| Value | Behavior |
|---|---|
| `true` | Copies existing streams without re-encoding |
| `false` | Re-encodes the video and audio streams |

When stream copying is enabled, processing is generally faster. However, cuts may not be frame-accurate because they depend on available keyframes.

If you omit `copy`, the default behavior is re-encoding.

## VideoSplitOption

`VideoSplitOption` provides configuration options for splitting a video into two separate files.

It supports individual filenames and progress callbacks for each output.

### Available Properties

| Property | Type | Description |
|---|---|---|
| `nameV1` | `string` | Custom filename for the first output |
| `nameV2` | `string` | Custom filename for the second output |
| `copy` | `boolean` | Enables stream copy mode |
| `onProgressV1` | `function` | Progress callback for the first output |
| `onProgressV2` | `function` | Progress callback for the second output |

### Example

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");

const outputs = await video.split(30, "./output", {
  nameV1: "first-part",
  nameV2: "second-part",

  copy: false,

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

console.log(outputs);
```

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
}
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