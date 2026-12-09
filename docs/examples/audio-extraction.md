# Audio Extraction

Audio extraction allows you to extract audio from a video file and save it separately. With **nodemediajs**, you can extract audio into different supported formats.

## Basic Example

The following example demonstrates how to extract audio from a video:

```ts
import Video from "nodemediajs";

const extractAudio = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio("mp3", "./output");

    console.log("Audio extracted successfully:", output);
  } catch (error) {
    console.error("Audio extraction failed:", error);
  }
};

extractAudio();
```

## Choosing an Audio Format

You can specify the desired audio format when extracting audio.

For example:

```ts
const output = await video.toAudio("mp3", "./output");
```

Choose a format supported by your FFmpeg installation and the package.

## Handling Errors

Audio extraction may fail because of invalid input files, unsupported formats, or processing errors.

Use `try...catch` to handle possible errors:

```ts
try {
  const output = await video.toAudio("mp3", "./output");
  console.log(output);
} catch (error) {
  console.error("Audio extraction failed:", error);
}
```

## Related Documentation

- [Installation](../guide/installation.md)
- [Quick Start](../guide/quick-start.md)
- [Audio Extraction](../features/audio-extraction.md)
- [Error Handling](./error-handling.md)
