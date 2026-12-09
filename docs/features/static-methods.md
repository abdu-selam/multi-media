# Static Methods

`nodemediajs` provides standalone functions for performing common media operations directly.

These functions allow you to retrieve metadata, check video files, convert video formats, extract audio, trim videos, and split videos without creating a `Video` instance.

## Importing Static Methods

You can import the functions directly from `nodemediajs`.

```ts
import {
  meta,
  isVideo,
  videoToMime,
  videoToAudio,
  trimVideo,
  splitVideo
} from "nodemediajs";
```

## Available Methods

### 1. Retrieve Metadata

Use `meta()` to retrieve complete metadata about a media file.

```ts
const metadata = await meta("./input.mp4");

console.log(metadata);
```

It returns information about the video's streams, audio, format, tags, and file properties.

### 2. Check Video Files

Use `isVideo()` to check whether a file is a valid video file.

```ts
const result = await isVideo("./input.mp4");

console.log("Is video:", result);
```

**Returns:** `Promise<boolean>`

The function returns `true` when the input is recognized as a video file and `false` otherwise. It can throw an error if FFprobe is unavailable.

### 3. Convert Video Formats

Use `videoToMime()` to convert a video into another supported format.

```ts
const output = await videoToMime(
  "./input.mp4",
  "mkv",
  "./output",
  {
    name: "converted-video"
  }
);

console.log(output);
```

**Syntax:**

```ts
videoToMime(input, type, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Input video file path |
| `type` | `VideoMimeTypes` | Desired output format |
| `destination` | `string` | Existing output directory |
| `options` | `VideoOption` | Optional processing settings |

**Returns:** `Promise<string>`

### 4. Extract Audio

Use `videoToAudio()` to extract audio from a video file.

```ts
const output = await videoToAudio(
  "./input.mp4",
  "mp3",
  "./output",
  {
    name: "extracted-audio"
  }
);

console.log(output);
```

**Syntax:**

```ts
videoToAudio(input, type, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Input video file path |
| `type` | `AudioMimeTypes` | Desired output audio format |
| `destination` | `string` | Existing output directory |
| `options` | `VideoOption` | Optional processing settings |

**Returns:** `Promise<string>`

### 5. Trim Videos

Use `trimVideo()` to extract a specific section from a video.

```ts
const output = await trimVideo(
  "./input.mp4",
  10,
  30,
  "./output",
  {
    name: "trimmed-video",
    copy: true
  }
);

console.log(output);
```

**Syntax:**

```ts
trimVideo(input, startSecond, endSecond, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Input video file path |
| `startSecond` | `number` | Starting timestamp in seconds |
| `endSecond` | `number` | Ending timestamp in seconds |
| `destination` | `string` | Existing output directory |
| `options` | `VideoTrimOption` | Optional trimming settings |

**Returns:** `Promise<string>`

### 6. Split Videos

Use `splitVideo()` to divide a video into two separate files at a specified timestamp.

```ts
const outputs = await splitVideo(
  "./input.mp4",
  30,
  "./output",
  {
    nameV1: "first-part",
    nameV2: "second-part"
  }
);

console.log("First part:", outputs[0]);
console.log("Second part:", outputs[1]);
```

**Syntax:**

```ts
splitVideo(input, second, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Input video file path |
| `second` | `number` | Timestamp where the video should be split |
| `destination` | `string` | Existing output directory |
| `options` | `VideoSplitOption` | Optional splitting settings |

**Returns:** `Promise<string[]>`

The returned array contains the paths of the two generated video files.

## Complete Example

You can combine multiple standalone functions in a single application.

```ts
import {
  meta,
  isVideo,
  videoToMime,
  videoToAudio
} from "nodemediajs";

async function processMedia() {
  try {
    const input = "./input.mp4";

    const valid = await isVideo(input);

    if (!valid) {
      throw new Error("The input is not a valid video file.");
    }

    const metadata = await meta(input);

    console.log("Video metadata:", metadata);

    const converted = await videoToMime(
      input,
      "webm",
      "./output"
    );

    console.log("Converted video:", converted);

    const audio = await videoToAudio(
      input,
      "mp3",
      "./output"
    );

    console.log("Extracted audio:", audio);
  } catch (error) {
    console.error("Media processing failed:", error);
  }
}

processMedia();
```

## Static Functions vs. Video Instance Methods

Both approaches provide access to the same core media-processing functionality. The main difference is how you interact with the package.

| Video Instance | Standalone Function |
|---|---|
| `video.meta()` | `meta(input)` |
| `video.isVideo()` | `isVideo(input)` |
| `video.toMime()` | `videoToMime(input, ...)` |
| `video.toAudio()` | `videoToAudio(input, ...)` |
| `video.trim()` | `trimVideo(input, ...)` |
| `video.split()` | `splitVideo(input, ...)` |

**Use instance methods** when you prefer creating a `Video` object and performing multiple operations on the same input.

**Use standalone functions** when you want to call individual operations directly without creating an instance.

## Important Notes

- All standalone functions are asynchronous and return promises.
- FFmpeg and FFprobe must be installed and available in your system's PATH.
- Input files must be valid, and destination directories must already exist.
- The optional processing settings are the same as those used by the corresponding instance methods.

For detailed information about individual operations, see the [Features](./index) section and [API Reference](/api/).