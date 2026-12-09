# TypeScript Types

nodemediajs is written in TypeScript and provides type definitions for metadata structures, supported media formats, and processing configurations.

These types help developers work with the package while maintaining type safety and better editor support.

## Importing Types

The following types are currently exported from the package root:

```ts
import type {
  FileMetaData,
  VideoMetaData,
  AudioMetaData,
  FormatMetaData,
  MetaData,
  VideoFormatConfig,
  VideoMimeTypes,
  AudioMimeTypes,
  AudioFormatConfig,
} from "nodemediajs";
```

## Metadata Types

These types describe the information returned by the metadata extraction methods.

### `FileMetaData`

Represents file system information about the input media file.

```ts
interface FileMetaData {
  filename: string;
  path: string;
  folder: string;
  extension: string;
  size: number;
  createdAt: Date;
  updatedAt: Date;
  lastAccessTime: Date;
}
```

### `VideoMetaData`

Represents information about the video stream.

```ts
interface VideoMetaData {
  codecName: string;
  codecLongName: string;
  width: number;
  height: number;
  frameRate: number;
  bitrate: number;
  aspectRatio: string;
  duration: number;
}
```

### `AudioMetaData`

Represents information about the audio stream.

```ts
interface AudioMetaData {
  codecName: string;
  codecLongName: string;
  sampleRate: number;
  channels: number;
  bitrate: number;
  duration: number;
}
```

### `FormatMetaData`

Represents information about the media container format.

```ts
interface FormatMetaData {
  name: string;
  longName: string;
  duration: number;
  bitrate: number;
}
```

### `MetaData`

Combines video, audio, format, tag, and file information into one structure.

```ts
interface MetaData {
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  tags: Record<string, string>;
  file: FileMetaData;
}
```

For property descriptions and usage examples, see [Metadata](/api/metadata).

## Supported Format Types

nodemediajs provides types for supported video and audio formats.

### `VideoMimeTypes`

Defines the supported video output formats.

```ts
type VideoMimeTypes =
  | "mp4"
  | "mkv"
  | "webm"
  | "avi"
  | "mov"
  | "mpeg"
  | "ogv"
  | "flv"
  | "m4v"
  | "3gp";
```

**Example:**

```ts
import type { VideoMimeTypes } from "nodemediajs";

const format: VideoMimeTypes = "webm";
```

### `AudioMimeTypes`

Defines the supported audio output formats.

```ts
type AudioMimeTypes = "mp3" | "m4a" | "wav" | "flac" | "ogg" | "aiff";
```

**Example:**

```ts
import type { AudioMimeTypes } from "nodemediajs";

const format: AudioMimeTypes = "mp3";
```

## Format Configuration Types

These types describe the configuration structures used internally for supported media formats.

### `VideoFormatConfig`

Represents a video format configuration.

```ts
interface VideoFormatConfig {
  extension: VideoMimeTypes;
  mimeType: string;
  ffmpegFormat: string;
  videoCodec: string;
  audioCodec: string;
}
```

### `AudioFormatConfig`

Represents an audio format configuration.

```ts
interface AudioFormatConfig {
  extension: AudioMimeTypes;
  codec: string;
  bitrate?: string;
  sampleRate: number;
  channels: number;
}
```

These configuration types are exported from the package root, but they are primarily intended for describing the package's format configuration structures.

## Processing Option Types

The following types are used by processing methods to configure conversions, trimming, splitting, and progress callbacks:

- `VideoOption`
- `VideoTrimOption`
- `VideoSplitOption`
- `onProgress`

They are currently used in the package's method signatures but are **not exported from the package root**.

See [Processing Options](/api/options) for their complete definitions and usage examples.

## Internal Types

The source code also contains additional types that are not part of the package's public root exports.

| Type                 | Description                                  |
| -------------------- | -------------------------------------------- |
| `FFmpegProgressData` | Describes FFmpeg processing progress data.   |
| `VideoOption`        | Describes conversion and extraction options. |
| `VideoTrimOption`    | Describes trimming options.                  |
| `VideoSplitOption`   | Describes splitting options.                 |
| `onProgress`         | Describes the progress callback signature.   |

These types should not be imported directly from `nodemediajs`.

## Type Usage Example

The following example demonstrates how to use the exported types when working with the package.

```ts
import Video from "nodemediajs";

import type {
  VideoMetaData,
  AudioMetaData,
  VideoMimeTypes,
  AudioMimeTypes,
} from "nodemediajs";

const video = new Video("./input.mp4");

const videoInfo: VideoMetaData = await video.videoMeta();
const audioInfo: AudioMetaData = await video.audioMeta();

const videoFormat: VideoMimeTypes = "webm";
const audioFormat: AudioMimeTypes = "mp3";

console.log(videoInfo);
console.log(audioInfo);

await video.toMime(videoFormat, "./output");
await video.toAudio(audioFormat, "./output");
```

## Related Documentation

- [Video Class](/api/video)
- [Metadata](/api/metadata)
- [Processing Options](/api/options)
- [Errors](/api/errors)
