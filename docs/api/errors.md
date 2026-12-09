# Errors

nodemediajs provides custom error classes to help identify and handle problems that may occur during video processing, metadata extraction, file validation, and format conversion.

These errors make it easier to understand what went wrong and respond appropriately in your application.

## Importing Errors

Error classes are available through the dedicated `nodemediajs/errors` subpath.

```ts
import {
  NotVideo,
  FFmpegError,
  FFmpegNotFound,
  FFprobeNotFound,
  InvalidMime,
  InvalidPath,
  InvalidSecond,
  DirectoryNotFound,
  NotFile
} from "nodemediajs/errors";
```

## Available Error Classes

### `NotVideo`

Indicates that the provided file is not recognized as a valid video.

This error may occur when an operation requires a valid video file but the input does not meet that requirement.

### `FFmpegError`

Represents an error associated with FFmpeg processing.

It can help identify failures that occur during media-processing operations.

### `FFmpegNotFound`

Indicates that FFmpeg could not be found or accessed in the system environment.

**How to resolve:**

- Install FFmpeg on your system.
- Make sure the FFmpeg executable is available through your system `PATH`.
- Verify the installation by running `ffmpeg -version` in your terminal.

### `FFprobeNotFound`

Indicates that FFprobe could not be found or accessed.

FFprobe is required for inspecting media information and retrieving metadata.

**How to resolve:**

- Install FFmpeg, which normally includes FFprobe.
- Ensure the FFprobe executable is available through your system `PATH`.
- Verify the installation using `ffprobe -version`.

### `InvalidMime`

Indicates that an unsupported or invalid media format was provided.

This error can occur when an unsupported video or audio format is used during conversion or extraction.

**How to resolve:**

- Check the requested output format.
- Use one of the supported formats listed in [TypeScript Types](/api/types).

### `InvalidPath`

Indicates that a provided file path is invalid or cannot be used.

**How to resolve:**

- Check that the path is correct.
- Verify that the application has permission to access the file.
- Use an appropriate absolute or relative path.

### `InvalidSecond`

Indicates that an invalid time value was provided during a trimming or splitting operation.

Examples of invalid values include negative times or time ranges that do not satisfy the operation's requirements.

**How to resolve:**

- Use non-negative time values.
- Make sure the ending time is greater than the starting time when trimming.
- Ensure the requested time does not exceed the video duration.

### `DirectoryNotFound`

Indicates that the specified output directory does not exist.

**How to resolve:**

Create the output directory before starting the processing operation.

```ts
import fs from "node:fs";

const outputDirectory = "./output";

if (!fs.existsSync(outputDirectory)) {
  fs.mkdirSync(outputDirectory, { recursive: true });
}
```

### `NotFile`

Indicates that the provided path does not point to a valid file.

**How to resolve:**

- Verify that the input path exists.
- Make sure the path points to a file rather than a directory.
- Check file permissions.

## Error Codes

nodemediajs uses error codes to identify different error conditions.

| Error Code | Description |
|---|---|
| `NOT_VIDEO` | The input is not recognized as a valid video. |
| `404_FFPROBE` | FFprobe is unavailable. |
| `404_FFMPEG` | FFmpeg is unavailable. |
| `NOT_FILE` | The provided path does not point to a valid file. |
| `INVALID_PATH` | The provided path is invalid. |
| `404_FOLDER` | The specified directory does not exist. |
| `INVALID_SECOND` | An invalid time value was provided. |
| `INVALID_VIDEO_MIME` | An unsupported video format was provided. |
| `INVALID_AUDIO_MIME` | An unsupported audio format was provided. |
| `FFMPEG_ERROR` | An FFmpeg processing error occurred. |

## Handling Errors

You can use JavaScript `try...catch` blocks to handle errors returned by nodemediajs operations.

### Basic Error Handling

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");

try {
  const output = await video.toMime("webm", "./output");

  console.log("Video converted:", output);
} catch (error) {
  console.error("Video processing failed:", error);
}
```

### Handling Specific Errors

You can import individual error classes and use `instanceof` to handle specific error conditions.

```ts
import Video from "nodemediajs";

import {
  FFmpegNotFound,
  FFprobeNotFound,
  NotVideo,
  InvalidMime,
  InvalidPath,
  DirectoryNotFound,
  InvalidSecond,
  NotFile
} from "nodemediajs/errors";

const video = new Video("./input.mp4");

try {
  const output = await video.toMime("webm", "./output");

  console.log(output);
} catch (error) {
  if (error instanceof FFmpegNotFound) {
    console.error("FFmpeg is not installed.");
  } else if (error instanceof FFprobeNotFound) {
    console.error("FFprobe is not installed.");
  } else if (error instanceof NotVideo) {
    console.error("The input is not a valid video.");
  } else if (error instanceof InvalidMime) {
    console.error("Unsupported media format.");
  } else if (error instanceof InvalidPath) {
    console.error("Invalid input path.");
  } else if (error instanceof DirectoryNotFound) {
    console.error("Output directory does not exist.");
  } else if (error instanceof InvalidSecond) {
    console.error("Invalid time value.");
  } else if (error instanceof NotFile) {
    console.error("The provided path is not a file.");
  } else {
    console.error("An unexpected error occurred:", error);
  }
}
```

## Best Practices

- Always wrap asynchronous processing operations in `try...catch` blocks.
- Check that input files exist before processing them.
- Make sure FFmpeg and FFprobe are installed and accessible.
- Validate time values before trimming or splitting videos.
- Use supported output formats.
- Ensure output directories exist before starting processing.
- Handle specific error classes when your application needs different responses for different failures.

## Related Documentation

- [Video Class](/api/video)
- [Standalone Functions](/api/standalone-functions)
- [Processing Options](/api/options)
- [TypeScript Types](/api/types)