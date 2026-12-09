# Processing Options

nodemediajs provides optional configuration objects that allow you to customize video-processing operations. You can use these options to control output filenames, monitor processing progress, and configure how video segments are processed.

Options are optional. If you do not provide them, the package uses its default processing behavior.

## Available Options

nodemediajs provides three processing option types:

| Type | Used With | Description |
|---|---|---|
| `VideoOption` | `toMime()`, `toAudio()`, `videoToMime()`, `videoToAudio()` | Configures conversion and audio extraction. |
| `VideoTrimOption` | `trim()`, `trimStart()`, `trimEnd()`, `trimVideo()` | Configures video trimming. |
| `VideoSplitOption` | `split()`, `splitVideo()` | Configures video splitting. |

## VideoOption

`VideoOption` provides options for video conversion and audio extraction.

### Type Definition

```ts
type VideoOption = {
  onProgress?: onProgress;
  name?: string;
};
```

### Properties

| Property | Type | Optional | Description |
|---|---|---|---|
| `onProgress` | `onProgress` | Yes | Callback for receiving processing progress updates. |
| `name` | `string` | Yes | Custom output filename. |

### Example

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");

const output = await video.toMime("webm", "./output", {
  name: "converted-video",
  onProgress: (progress) => {
    console.log(progress);
  }
});

console.log(output);
```

The same options can be used with `toAudio()`, `videoToMime()`, and `videoToAudio()`.

## VideoTrimOption

`VideoTrimOption` provides additional configuration for trimming video files.

### Type Definition

```ts
type VideoTrimOption = {
  onProgress?: onProgress;
  copy?: boolean;
  name?: string;
};
```

### Properties

| Property | Type | Optional | Description |
|---|---|---|---|
| `onProgress` | `onProgress` | Yes | Callback for receiving trimming progress updates. |
| `copy` | `boolean` | Yes | Enables stream-copy processing when supported by the implementation. |
| `name` | `string` | Yes | Custom output filename. |

### Example

```ts
const output = await video.trim(10, 30, "./output", {
  name: "trimmed-video",
  copy: true,
  onProgress: (progress) => {
    console.log(progress);
  }
});

console.log(output);
```

You can also use `VideoTrimOption` with `trimStart()`, `trimEnd()`, and the standalone `trimVideo()` function.

## VideoSplitOption

`VideoSplitOption` provides configuration for splitting a video into two separate files.

### Type Definition

```ts
type VideoSplitOption = {
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
};
```

### Properties

| Property | Type | Optional | Description |
|---|---|---|---|
| `copy` | `boolean` | Yes | Enables stream-copy processing when supported by the implementation. |
| `onProgressV1` | `onProgress` | Yes | Progress callback for the first output video. |
| `onProgressV2` | `onProgress` | Yes | Progress callback for the second output video. |
| `nameV1` | `string` | Yes | Custom filename for the first output video. |
| `nameV2` | `string` | Yes | Custom filename for the second output video. |

### Example

```ts
const outputs = await video.split(30, "./output", {
  nameV1: "first-part",
  nameV2: "second-part",
  copy: true,

  onProgressV1: (progress) => {
    console.log("First video:", progress);
  },

  onProgressV2: (progress) => {
    console.log("Second video:", progress);
  }
});

console.log(outputs);
```

Each progress callback monitors its corresponding output operation.

## Progress Callback

The processing option types use the `onProgress` callback to report progress information during processing.

### Type Definition

```ts
type onProgress = (
  progressData: Record<string, string | number | undefined>
) => void;
```

### Example

```ts
const output = await video.toMime("mp4", "./output", {
  onProgress: (progressData) => {
    console.log("Processing update:", progressData);
  }
});
```

The callback receives an object containing progress information reported by the processing operation.

## Custom Output Names

You can use the `name` property to specify a custom output filename for conversion, extraction, and trimming operations.

For splitting, use `nameV1` and `nameV2` to specify the names of the two output files.

### Conversion Example

```ts
await video.toMime("webm", "./output", {
  name: "my-video"
});
```

### Splitting Example

```ts
await video.split(30, "./output", {
  nameV1: "part-one",
  nameV2: "part-two"
});
```

## Stream Copy Option

The `copy` option is available for trimming and splitting operations.

```ts
await video.trim(10, 30, "./output", {
  copy: true
});
```

When enabled, stream-copy processing can avoid re-encoding media streams where supported. This may make processing faster, but the resulting cut points can be less precise because stream copying is constrained by media packet and keyframe boundaries.

## Combining Options

You can combine multiple properties in the same options object.

```ts
const outputs = await video.split(60, "./output", {
  copy: true,
  nameV1: "intro",
  nameV2: "main-content",

  onProgressV1: (progress) => {
    console.log("Intro progress:", progress);
  },

  onProgressV2: (progress) => {
    console.log("Main content progress:", progress);
  }
});
```

## Related Documentation

- [Video Class](/api/video)
- [Standalone Functions](/api/standalone-functions)
- [Metadata](/api/metadata)
- [TypeScript Types](/api/types)