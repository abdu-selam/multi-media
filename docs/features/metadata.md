# Metadata

The `nodemediajs` package allows you to retrieve detailed information about video and audio files using FFprobe.

You can access metadata through the `Video` class or use the static `Video.meta()` method to retrieve all available information at once.

## Getting Started

First, import the `Video` class and create an instance using your media file path.

```ts
import { Video } from "nodemediajs";

const video = new Video("./input.mp4");
```

## Available Metadata Methods

The `Video` class provides five methods for retrieving different types of metadata.

### 1. Video Metadata

Use `videoMeta()` to retrieve information about the video stream.

```ts
const metadata = await video.videoMeta();

console.log(metadata);
```

It returns information such as:

- `codecName` – Name of the video codec.
- `codecLongName` – Full name of the codec.
- `width` – Video width in pixels.
- `height` – Video height in pixels.
- `frameRate` – Video frame rate.
- `bitrate` – Video bitrate.
- `aspectRatio` – Video aspect ratio.
- `duration` – Video duration.

### 2. Audio Metadata

Use `audioMeta()` to retrieve information about the audio stream.

```ts
const metadata = await video.audioMeta();

console.log(metadata);
```

It includes:

- `codecName` – Name of the audio codec.
- `codecLongName` – Full name of the codec.
- `sampleRate` – Audio sample rate.
- `channels` – Number of audio channels.
- `bitrate` – Audio bitrate.
- `duration` – Audio duration.

### 3. Format Metadata

Use `formatMeta()` to retrieve information about the media container format.

```ts
const metadata = await video.formatMeta();

console.log(metadata);
```

It includes:

- `name` – Format name.
- `longName` – Full format name.
- `duration` – Media duration.
- `bitrate` – Overall media bitrate.

### 4. File Metadata

Use `fileMeta()` to retrieve information about the media file itself.

```ts
const metadata = await video.fileMeta();

console.log(metadata);
```

It includes:

- `filename` – File name.
- `path` – Full file path.
- `folder` – Directory containing the file.
- `extension` – File extension.
- `size` – File size.
- `createdAt` – File creation time.
- `updatedAt` – Last modification time.
- `lastAccessTime` – Last access time.

### 5. Complete Metadata

Use `meta()` to retrieve all available metadata in a single call.

```ts
const metadata = await video.meta();

console.log(metadata);
```

The returned object contains:

```ts
{
  video: VideoMetaData;
  audio: AudioMetaData;
  format: FormatMetaData;
  tags: Record<string, string>;
  file: FileMetaData;
}
```

This is useful when you need complete information about a media file without calling each metadata method separately.

## Static Metadata Method

You can also retrieve complete metadata without creating a `Video` instance.

Use the static `Video.meta()` method and pass the file path directly.

```ts
import { Video } from "nodemediajs";

const metadata = await Video.meta("./input.mp4");

console.log(metadata);
```

This method returns the same complete metadata structure as the instance `meta()` method.

## Example

Here is a practical example of retrieving and displaying selected metadata.

```ts
import { Video } from "nodemediajs";

async function getVideoInformation() {
  const video = new Video("./input.mp4");

  const metadata = await video.meta();

  console.log("Filename:", metadata.file.filename);
  console.log(
    "Resolution:",
    `${metadata.video.width}x${metadata.video.height}`,
  );
  console.log("Frame Rate:", metadata.video.frameRate);
  console.log("Duration:", metadata.format.duration);
  console.log("Video Codec:", metadata.video.codecName);
  console.log("Audio Codec:", metadata.audio.codecName);
}

getVideoInformation();
```

## Important Notes

- FFprobe must be installed and available in your system's PATH.
- The provided file path must point to a valid media file.
- Metadata availability depends on the streams contained in the media file. For example, an audio-only file does not have video stream metadata.

For more information about the available metadata types, see the [API Reference](/api/).
