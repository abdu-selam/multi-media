# Examples

Explore practical examples demonstrating how to use **nodemediajs** for video and audio processing in Node.js.

These examples cover common media-processing tasks, from converting video formats and extracting audio to trimming, splitting, and retrieving media metadata.

Each example includes code snippets and explanations to help you understand how to use the package in real projects.

## Available Examples

### Video Processing

- [Video Conversion](./video-conversion.md) — Convert videos between supported formats.
- [Video Trimming](./video-trimming.md) — Trim videos and extract specific segments.
- [Video Splitting](./video-splitting.md) — Split videos into separate parts.

### Audio Processing

- [Audio Extraction](./audio-extraction.md) — Extract audio from video files and save it in different formats.

### Media Information

- [Metadata Extraction](./metadata-extraction.md) — Retrieve information about video and audio files.

### Error Handling

- [Error Handling](./error-handling.md) — Handle processing errors and manage exceptions.

## Before You Start

Make sure you have installed `nodemediajs` and have a media file available for testing.

```bash
npm install nodemediajs
```

Most examples assume that you are working in a Node.js environment and have access to the required FFmpeg dependencies.

:::info
Replace example input and output paths with paths that match your project. Some operations may require additional FFmpeg options depending on the media file and desired output.
:::
