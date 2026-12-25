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

  VideoMimeTypes,
  AudioMimeTypes,

  VideoOption,
  VideoExtendedOption,
  VideoTrimOption,
  VideoTrimExtendedOption,
  VideoSplitOption,
  VideoSplitExtendedOption,
  onProgress,
  FFmpegProgressData,
} from "nodemediajs/types";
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

### `AudioMimeTypes`

Defines the supported audio output formats.

```ts
type AudioMimeTypes = "mp3" | "m4a" | "wav" | "flac" | "ogg" | "aiff";
```

## Processing Option Types

The following types are used by processing methods to configure conversions, trimming, splitting, and progress callbacks:

### `VideoOption`

Define the `options` for the conversion and audio extraction methods.

```ts
interface VideoOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  onProgress?: onProgress;
  name?: string;
}
```

### `VideoExtendedOption`

Define the `options` for the conversion and audio extraction stand alone functions.

```ts
interface VideoExtendedOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  onProgress?: onProgress;
  name?: string;
  excutePath?: CommandOptions;
}
```

### `VideoTrimOption`

Define the `options` for the triming methods.

```ts
interface VideoTrimOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  onProgress?: onProgress;
  name?: string;
  copy?: boolean;
}
```

### `VideoTrimExtendedOption`

Define the `options` for the triming stand alone function.

```ts
interface VideoTrimExtendedOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  onProgress?: onProgress;
  name?: string;
  copy?: boolean;
  excutePath?: CommandOptions;
}
```

### `VideoSplitOption`

Define the `options` for the splitting methods.

```ts
interface VideoTrimExtendedOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
}
```

### `VideoSplitExtendedOption`

Define the `options` for the splitting methods.

```ts
interface VideoTrimExtendedOption {
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
  excutePath?: CommandOptions;
}
```

### `onProgress`

Defines the progress handler callback function for all processes.

```ts
type onProgress = (progressData: FFmpegProgressData) => void;
```

### `FFmpegProgressData`

Defines the parameter that come from `progressData` in progress hanadler callback.

```ts
interface FFmpegProgressData {
  frame?: number | undefined;
  fps?: number | undefined;
  bitrate?: string | undefined;
  size?: number | undefined;
  time: number;
  speed?: string | undefined;
  status: "continue" | "end";
  duration?: number;
  progress?: number;
}
```

See [Processing Options](/api/options) for their complete definitions and usage examples.

## Related Documentation

- [Video Class](/api/video)
- [Metadata](/api/metadata)
- [Processing Options](/api/options)
- [Errors](/api/errors)
