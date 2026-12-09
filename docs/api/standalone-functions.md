# Standalone Functions

nodemediajs provides standalone functions for common video-processing operations. These functions allow you to validate, convert, extract audio, trim, and split video files without creating a `Video` class instance.

## Importing

Import the functions you need directly from `nodemediajs`.

```ts
import {
  isVideo,
  videoToMime,
  videoToAudio,
  trimVideo,
  splitVideo
} from "nodemediajs";
```

## Video Validation

### `isVideo()`

Checks whether the specified file is a valid video.

```ts
isVideo(input: string): Promise<boolean>
```

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Path to the input file. |

**Example:**

```ts
import { isVideo } from "nodemediajs";

const valid = await isVideo("./input.mp4");

console.log(valid);
```

Returns `true` if the file is recognized as a valid video; otherwise, returns `false`.

## Video Conversion

### `videoToMime()`

Converts a video file into another supported video format.

```ts
videoToMime(
  input: string,
  type: VideoMimeTypes,
  destination: string,
  options?: VideoOption
): Promise<string>
```

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Path to the input video. |
| `type` | `VideoMimeTypes` | Target video format. |
| `destination` | `string` | Output directory. |
| `options` | `VideoOption` | Optional processing configuration. |

**Example:**

```ts
import { videoToMime } from "nodemediajs";

const output = await videoToMime(
  "./input.mp4",
  "webm",
  "./output"
);

console.log(output);
```

The function returns the path of the converted video.

## Audio Extraction

### `videoToAudio()`

Extracts the audio stream from a video file and saves it in the specified audio format.

```ts
videoToAudio(
  input: string,
  type: AudioMimeTypes,
  destination: string,
  options?: VideoOption
): Promise<string>
```

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Path to the input video. |
| `type` | `AudioMimeTypes` | Target audio format. |
| `destination` | `string` | Output directory. |
| `options` | `VideoOption` | Optional processing configuration. |

**Example:**

```ts
import { videoToAudio } from "nodemediajs";

const output = await videoToAudio(
  "./input.mp4",
  "mp3",
  "./output"
);

console.log(output);
```

The function returns the path of the extracted audio file.

## Video Trimming

### `trimVideo()`

Trims a video between a specified starting and ending time.

```ts
trimVideo(
  input: string,
  startSecond: number,
  endSecond: number,
  destination: string,
  options?: VideoTrimOption
): Promise<string>
```

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Path to the input video. |
| `startSecond` | `number` | Starting time in seconds. |
| `endSecond` | `number` | Ending time in seconds. |
| `destination` | `string` | Output directory. |
| `options` | `VideoTrimOption` | Optional trimming configuration. |

**Example:**

```ts
import { trimVideo } from "nodemediajs";

const output = await trimVideo(
  "./input.mp4",
  10,
  30,
  "./output"
);

console.log(output);
```

This example extracts the video segment between 10 and 30 seconds.

## Video Splitting

### `splitVideo()`

Splits a video into two separate files at the specified time.

```ts
splitVideo(
  input: string,
  second: number,
  destination: string,
  options?: VideoSplitOption
): Promise<string[]>
```

| Parameter | Type | Description |
|---|---|---|
| `input` | `string` | Path to the input video. |
| `second` | `number` | Time in seconds at which to split the video. |
| `destination` | `string` | Output directory. |
| `options` | `VideoSplitOption` | Optional splitting configuration. |

**Example:**

```ts
import { splitVideo } from "nodemediajs";

const outputs = await splitVideo(
  "./input.mp4",
  30,
  "./output"
);

console.log(outputs);
```

The function returns an array containing the paths of the two generated video files.

## Processing Options

All standalone processing functions accept optional configuration objects where supported.

| Function | Options Type |
|---|---|
| `videoToMime()` | `VideoOption` |
| `videoToAudio()` | `VideoOption` |
| `trimVideo()` | `VideoTrimOption` |
| `splitVideo()` | `VideoSplitOption` |

For available properties and configuration examples, see [Processing Options](/api/options).

## Important Notes

- Input files must exist and be valid for the requested operation.
- The output directory must already exist.
- FFmpeg and FFprobe must be installed and accessible from your system environment.
- Time values are specified in seconds.
- Conversion and trimming functions return a single output path.
- Splitting functions return an array containing two output paths.
- Standalone functions perform the same core operations as their corresponding `Video` instance methods.

## Related Documentation

- [Video Class](/api/video)
- [Processing Options](/api/options)
- [Metadata](/api/metadata)
- [Errors](/api/errors)