# Metadata Extraction

Metadata extraction allows you to retrieve information about a media file without manually inspecting its contents.

With **nodemediajs**, you can access media information such as format, duration, dimensions, and other available properties.

## Basic Example

The following example demonstrates how to retrieve metadata from a video:

```ts
import { Video } from "nodemediajs";

const extractMetadata = async () => {
  try {
    const video = new Video("./input.mp4");

    const metadata = await video.meta();

    console.log("Video metadata:", metadata);
  } catch (error) {
    console.error("Metadata extraction failed:", error);
  }
};

extractMetadata();
```

## Working with Metadata

The extracted metadata can help you understand the properties of a media file.

Depending on the media file and the information returned by FFmpeg, metadata may include:

- **Format:** The media container format.
- **Duration:** The total length of the media.
- **Width:** The video width in pixels.
- **Height:** The video height in pixels.
- **Bitrate:** The media bitrate.
- **Streams:** Available audio and video streams.

## Using Metadata in Your Application

You can use extracted metadata to display media information or validate files before processing them.

For example:

```ts
const metadata = await video.meta();

console.log("Duration:", metadata.video.duration);
console.log("Format:", metadata.video.format);
```

Make sure to check the returned metadata structure before accessing individual properties.

## Handling Errors

Metadata extraction may fail if the input file does not exist, is corrupted, or cannot be processed by FFmpeg.

```ts
try {
  const metadata = await video.meta();
  console.log(metadata);
} catch (error) {
  console.error("Could not extract metadata:", error);
}
```

## Related Documentation

- [Metadata](../features/metadata.md)
- [Video Conversion](./video-conversion.md)
- [Error Handling](./error-handling.md)
