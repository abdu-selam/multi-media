# Video Class

The `Video` class provides an object-oriented interface for working with video files in Node.js. It allows you to extract media metadata, check whether a file is a valid video, convert formats, extract audio, trim videos, and split videos into separate parts.

## Importing

You can import the `Video` class using named export.

```ts
import { Video } from "nodemediajs";
```

## Creating an Instance

Create a `Video` instance by passing the input video file path to the constructor.

```ts
const video = new Video("./input.mp4");
```

### Constructor

```ts
new Video(input: string, excutePath: CommandOptions)
```

| Parameter    | Type     | Description                          |
| ------------ | -------- | ------------------------------------ |
| `input`      | `string` | Path to the input video file.        |
| `excutePath` | `object` | `ffmpeg` and `ffprobe` excution path |

**excutePath**:

> It has two properties to represent path to `ffmpeg` and `ffprobe`

| Parameter | Type     | Default   | Description                 |
| --------- | -------- | --------- | --------------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | The `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | The `ffprobe` excution path |

**Example**

```ts
new Video("./input.mp4", {
  ffmpeg: "/usr/bin/ffmpeg",
  ffprobe: "/usr/bin/ffprobe",
});
```

## Instance Methods

### Metadata Methods

These methods retrieve different types of metadata from the input video.

#### `videoMeta()`

Retrieves video stream information, including codec, dimensions, frame rate, bitrate, aspect ratio, and duration.

```ts
video.videoMeta(): Promise<VideoMetaData>
```

**Example:**

```ts
const metadata = await video.videoMeta();

console.log(metadata.width);
console.log(metadata.height);
console.log(metadata.duration);
```

#### `audioMeta()`

Retrieves audio stream information from the input video.

```ts
video.audioMeta(): Promise<AudioMetaData>
```

**Example:**

```ts
const metadata = await video.audioMeta();

console.log(metadata.codecName);
console.log(metadata.sampleRate);
console.log(metadata.channels);
```

#### `fileMeta()`

Retrieves information about the input file, such as its name, path, extension, size, and timestamps.

```ts
video.fileMeta(): Promise<FileMetaData>
```

**Example:**

```ts
const metadata = await video.fileMeta();

console.log(metadata.filename);
console.log(metadata.extension);
console.log(metadata.size);
```

#### `formatMeta()`

Retrieves container format information, including its name, duration, and bitrate.

```ts
video.formatMeta(): Promise<FormatMetaData>
```

**Example:**

```ts
const metadata = await video.formatMeta();

console.log(metadata.name);
console.log(metadata.longName);
console.log(metadata.duration);
```

#### `meta()`

Retrieves all available metadata in a single operation.

```ts
video.meta(): Promise<MetaData>
```

**Example:**

```ts
const metadata = await video.meta();

console.log(metadata.video);
console.log(metadata.audio);
console.log(metadata.format);
console.log(metadata.file);
```

For detailed information about the returned metadata properties, see the [Metadata](/api/metadata) reference.

### Video Validation

#### `isVideo()`

Checks whether the input file is a valid video.

```ts
video.isVideo(): Promise<boolean>
```

**Example:**

```ts
const valid = await video.isVideo();

if (valid) {
  console.log("Valid video file");
} else {
  console.log("Invalid video file");
}
```

### Video Conversion

#### `toMime()`

Converts the input video into another supported video format.

```ts
video.toMime(
  type: VideoMimeTypes,
  destination: string,
  options?: VideoOption
): Promise<string>
```

| Parameter     | Type             | Description                        |
| ------------- | ---------------- | ---------------------------------- |
| `type`        | `VideoMimeTypes` | Target video format.               |
| `destination` | `string`         | Output directory.                  |
| `options`     | `VideoOption`    | Optional processing configuration. |

**Example:**

```ts
const output = await video.toMime("webm", "./output");

console.log(output);
```

See [Processing Options](/api/options) for available configuration options.

### Audio Extraction

#### `toAudio()`

Extracts the audio stream from the input video and saves it in the specified audio format.

```ts
video.toAudio(
  type: AudioMimeTypes,
  destination: string,
  options?: VideoOption
): Promise<string>
```

| Parameter     | Type             | Description                        |
| ------------- | ---------------- | ---------------------------------- |
| `type`        | `AudioMimeTypes` | Target audio format.               |
| `destination` | `string`         | Output directory.                  |
| `options`     | `VideoOption`    | Optional processing configuration. |

**Example:**

```ts
const output = await video.toAudio("mp3", "./output");

console.log(output);
```

### Video Trimming

#### `trim()`

Trims a video between a specified start and end time.

```ts
video.trim(
  start: number,
  end: number,
  destination: string,
  options?: VideoTrimOption
): Promise<string>
```

| Parameter     | Type              | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `start`       | `number`          | Starting time in seconds.        |
| `end`         | `number`          | Ending time in seconds.          |
| `destination` | `string`          | Output directory.                |
| `options`     | `VideoTrimOption` | Optional trimming configuration. |

**Example:**

```ts
const output = await video.trim(10, 30, "./output");

console.log(output);
```

#### `trimStart()`

Trims the video from the specified starting time to the end of the video.

```ts
video.trimStart(
  second: number,
  destination: string,
  options?: VideoTrimOption
): Promise<string>
```

| Parameter     | Type              | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `second`      | `number`          | Starting time in seconds.        |
| `destination` | `string`          | Output directory.                |
| `options`     | `VideoTrimOption` | Optional trimming configuration. |

**Example:**

```ts
const output = await video.trimStart(15, "./output");
```

#### `trimEnd()`

Trims the video from the beginning up to the specified ending time.

```ts
video.trimEnd(
  second: number,
  destination: string,
  options?: VideoTrimOption
): Promise<string>
```

| Parameter     | Type              | Description                      |
| ------------- | ----------------- | -------------------------------- |
| `second`      | `number`          | Ending time in seconds.          |
| `destination` | `string`          | Output directory.                |
| `options`     | `VideoTrimOption` | Optional trimming configuration. |

**Example:**

```ts
const output = await video.trimEnd(30, "./output");
```

### Video Splitting

#### `split()`

Splits the input video into two separate video files at the specified time.

```ts
video.split(
  second: number,
  destination: string,
  options?: VideoSplitOption
): Promise<string[]>
```

| Parameter     | Type               | Description                                  |
| ------------- | ------------------ | -------------------------------------------- |
| `second`      | `number`           | Time in seconds at which the video is split. |
| `destination` | `string`           | Output directory.                            |
| `options`     | `VideoSplitOption` | Optional splitting configuration.            |

**Example:**

```ts
const outputs = await video.split(30, "./output");

console.log(outputs);
```

The method returns an array containing the paths of the two generated video files.

## Static Methods

Static methods can be called directly on the `Video` class without creating an instance.

### `Video.meta()`

Retrieves all available metadata for a video file.

```ts
Video.meta(path: string, ffprobeExcPath: string = "ffprobe"): Promise<MetaData>
```

**Example:**

```ts
const metadata = await Video.meta("./input.mp4");

console.log(metadata);
```

### `Video.isVideo()`

Checks whether a file is a valid video without creating a `Video` instance.

```ts
Video.isVideo(path: string,ffprobeExcPath: string = "ffprobe"): Promise<boolean>
```

**Example:**

```ts
const valid = await Video.isVideo("./input.mp4");

console.log(valid);
```

## Important Notes

- The input path must point to an existing video file for video processing and metadata extraction.
- The output directory must already exist before performing conversion, extraction, trimming, or splitting.
- FFmpeg and FFprobe must be available in your system environment.
- Time parameters for trimming and splitting are specified in seconds.
- Processing methods return the generated output path or paths.
- The `split()` method returns two output paths.

## Related Documentation

- [Standalone Functions](/api/standalone-functions)
- [Metadata](/api/metadata)
- [Processing Options](/api/options)
- [Errors](/api/errors)
