# Metadata

nodemediajs provides metadata extraction methods that allow you to retrieve detailed information about video files, audio streams, file properties, and media container formats.

You can retrieve metadata using the `Video` class.

## Retrieving Metadata

The `Video` class provides five metadata methods:

| Method         | Returns          | Description                    |
| -------------- | ---------------- | ------------------------------ |
| `videoMeta()`  | `VideoMetaData`  | Video stream information.      |
| `audioMeta()`  | `AudioMetaData`  | Audio stream information.      |
| `fileMeta()`   | `FileMetaData`   | File system information.       |
| `formatMeta()` | `FormatMetaData` | Container format information.  |
| `meta()`       | `MetaData`       | Combined metadata information. |

### Example

```ts
import { Video } from "nodemediajs";

const video = new Video("./input.mp4");

// Retrieve all metadata
const metadata = await video.meta();

console.log(metadata);
```

You can also retrieve individual metadata objects:

```ts
const videoInfo = await video.videoMeta();
const audioInfo = await video.audioMeta();
const fileInfo = await video.fileMeta();
const formatInfo = await video.formatMeta();
```

## Video Metadata

`VideoMetaData` contains information about the video stream, including its codec, resolution, frame rate, bitrate, aspect ratio, and duration.

### Type Definition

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

### Properties

| Property        | Type     | Description                    |
| --------------- | -------- | ------------------------------ |
| `codecName`     | `string` | Short name of the video codec. |
| `codecLongName` | `string` | Full name of the video codec.  |
| `width`         | `number` | Video width in pixels.         |
| `height`        | `number` | Video height in pixels.        |
| `frameRate`     | `number` | Video frame rate.              |
| `bitrate`       | `number` | Video stream bitrate.          |
| `aspectRatio`   | `string` | Video display aspect ratio.    |
| `duration`      | `number` | Video duration in seconds.     |

### Example

```ts
const metadata = await video.videoMeta();

console.log("Resolution:", metadata.width, "x", metadata.height);
console.log("Frame rate:", metadata.frameRate);
console.log("Codec:", metadata.codecName);
console.log("Duration:", metadata.duration);
```

## Audio Metadata

`AudioMetaData` contains information about the audio stream, including its codec, sample rate, number of channels, bitrate, and duration.

### Type Definition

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

### Properties

| Property        | Type     | Description                    |
| --------------- | -------- | ------------------------------ |
| `codecName`     | `string` | Short name of the audio codec. |
| `codecLongName` | `string` | Full name of the audio codec.  |
| `sampleRate`    | `number` | Audio sample rate in Hz.       |
| `channels`      | `number` | Number of audio channels.      |
| `bitrate`       | `number` | Audio stream bitrate.          |
| `duration`      | `number` | Audio duration in seconds.     |

### Example

```ts
const metadata = await video.audioMeta();

console.log("Codec:", metadata.codecName);
console.log("Sample rate:", metadata.sampleRate);
console.log("Channels:", metadata.channels);
console.log("Duration:", metadata.duration);
```

## File Metadata

`FileMetaData` contains information about the input file and its file system properties.

### Type Definition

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

### Properties

| Property         | Type     | Description                    |
| ---------------- | -------- | ------------------------------ |
| `filename`       | `string` | Name of the input file.        |
| `path`           | `string` | Full path to the input file.   |
| `folder`         | `string` | Directory containing the file. |
| `extension`      | `string` | File extension.                |
| `size`           | `number` | File size in bytes.            |
| `createdAt`      | `Date`   | File creation timestamp.       |
| `updatedAt`      | `Date`   | Last modification timestamp.   |
| `lastAccessTime` | `Date`   | Last access timestamp.         |

### Example

```ts
const metadata = await video.fileMeta();

console.log("Filename:", metadata.filename);
console.log("Extension:", metadata.extension);
console.log("Size:", metadata.size);
console.log("Last modified:", metadata.updatedAt);
```

## Format Metadata

`FormatMetaData` contains information about the media container format.

### Type Definition

```ts
interface FormatMetaData {
  name: string;
  longName: string;
  duration: number;
  bitrate: number;
}
```

### Properties

| Property   | Type     | Description                         |
| ---------- | -------- | ----------------------------------- |
| `name`     | `string` | Short name of the container format. |
| `longName` | `string` | Full name of the container format.  |
| `duration` | `number` | Media duration in seconds.          |
| `bitrate`  | `number` | Overall media bitrate.              |

### Example

```ts
const metadata = await video.formatMeta();

console.log("Format:", metadata.name);
console.log("Full name:", metadata.longName);
console.log("Duration:", metadata.duration);
console.log("Bitrate:", metadata.bitrate);
```

## Combined Metadata

`MetaData` combines video, audio, format, file, and tag information into a single object.

### Type Definition

```ts
interface MetaData {
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  tags: Record<string, string>;
  file: FileMetaData;
}
```

### Properties

| Property | Type                     | Description                       |
| -------- | ------------------------ | --------------------------------- |
| `video`  | `VideoMetaData`          | Video stream metadata.            |
| `audio`  | `AudioMetaData`          | Audio stream metadata.            |
| `format` | `FormatMetaData`         | Container format metadata.        |
| `tags`   | `Record<string, string>` | Media tags and associated values. |
| `file`   | `FileMetaData`           | File system metadata.             |

### Example

```ts
const metadata = await video.meta();

console.log("Video:", metadata.video);
console.log("Audio:", metadata.audio);
console.log("Format:", metadata.format);
console.log("Tags:", metadata.tags);
console.log("File:", metadata.file);
```

## Retrieving Metadata Without an Instance

You can also retrieve combined metadata using the static `Video.meta()` method.

```ts
import { Video } from "nodemediajs";

const metadata = await Video.meta("./input.mp4");

console.log(metadata);
```

This is useful when you only need metadata and do not need to create a `Video` instance.

## Important Notes

- Metadata extraction requires FFprobe to be installed and accessible from your system environment.
- The input file must exist and be a valid video for the metadata methods documented here.
- Duration values are represented in seconds.
- File size is represented in bytes.
- Frame rate, bitrate, dimensions, and sample rate are represented as numeric values.
- Some metadata values depend on the streams and tags available in the input file.

## Related Documentation

- [Video Class](/api/video)
- [Standalone Functions](/api/standalone-functions)
- [Processing Options](/api/options)
- [TypeScript Types](/api/types)
- [Errors](/api/errors)
