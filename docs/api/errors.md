# Errors

nodemediajs provides custom error classes to help identify and handle problems that may occur during video processing, metadata extraction, file validation, and format conversion.

These errors make it easier to understand what went wrong and respond appropriately in your application.

## Importing Errors

Error classes are available through the dedicated `nodemediajs/errors` subpath.

```ts
import {
  NotVideo,
  NotFile,
  DirectoryNotFound,
  PathExist,
  PathNotDirectory,
  PathPermissionDenied,
  DiskFull,
  FFmpegError,
  FFmpegNotFound,
  FFprobeNotFound,
  SplitFFmpegError,
  InvalidMime,
  InvalidPath,
  InvalidSecond,
  AbortError,
  FFmpegTimeoutError,
} from "nodemediajs/errors";
```

## Available Error Classes

### `NotVideo`

Indicates that the provided file is not recognized as a valid video.

This error may occur when an operation requires a valid video file but the input does not meet that requirement.

**Properties**

| Property     | Value                  |
| ------------ | ---------------------- |
| `name`       | `"NotVideo"`           |
| `message`    | `string`               |
| `suggestion` | `string`               |
| `code`       | `"NOT_VIDEO"`          |
| `details`    | `{input_path: string}` |

### `NotFile`

Indicates that the provided path does not point to a valid file.

**Properties**

| Property     | Value                  |
| ------------ | ---------------------- |
| `name`       | `"NotFile"`            |
| `message`    | `string`               |
| `suggestion` | `string`               |
| `code`       | `"NOT_FILE"`           |
| `details`    | `{input_path: string}` |

### `DirectoryNotFound`

Indicates that the specified output directory does not exist.

**Properties**

| Property     | Value                   |
| ------------ | ----------------------- |
| `name`       | `"DirectoryNotFound"`   |
| `message`    | `string`                |
| `suggestion` | `string`                |
| `code`       | `"DIRECTORY_NOT_FOUND"` |
| `details`    | `{input_path: string}`  |

### `PathExist`

Indicates that the specified path does not exist.

**Properties**

| Property     | Value            |
| ------------ | ---------------- |
| `name`       | `"PathExist"`    |
| `message`    | `string`         |
| `suggestion` | `string`         |
| `code`       | `"PATH_EXIST"`   |
| `details`    | `{path: string}` |

### `PathNotDirectory`

Indicates that the specified output directory is not directory.

**Properties**

| Property     | Value                  |
| ------------ | ---------------------- |
| `name`       | `"PathNotDirectory"`   |
| `message`    | `string`               |
| `suggestion` | `string`               |
| `code`       | `"PATH_NOT_DIRECTORY"` |
| `details`    | `{path: string}`       |

### `PathPermissionDenied`

Indicates that the specified path permission is denied to write on it.

**Properties**

| Property     | Value                      |
| ------------ | -------------------------- |
| `name`       | `"PathPermissionDenied"`   |
| `message`    | `string`                   |
| `suggestion` | `string`                   |
| `code`       | `"PATH_PERMISSION_DENIED"` |
| `details`    | `{path: string}`           |

### `DiskFull`

Indicates that the disk of the device is full.

**Properties**

| Property     | Value            |
| ------------ | ---------------- |
| `name`       | `"DiskFull"`     |
| `message`    | `string`         |
| `suggestion` | `string`         |
| `code`       | `"DISK_FULL"`    |
| `details`    | `{path: string}` |

### `FFmpegError`

Represents an error associated with FFmpeg processing.

It can help identify failures that occur during media-processing operations.

**Properties**

| Property     | Value                                                                                                                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`       | `"FFmpegError"`                                                                                                                                                                                                     |
| `message`    | `string`                                                                                                                                                                                                            |
| `suggestion` | `string`                                                                                                                                                                                                            |
| `code`       | `"FFMPEG_ERROR"`                                                                                                                                                                                                    |
| `cause`      | `unknown`                                                                                                                                                                                                           |
| `details`    | <code>{<br>&nbsp;&nbsp;output: string;<br>&nbsp;&nbsp;exit_code?: number \| null;<br>&nbsp;&nbsp;path?: string;<br>&nbsp;&nbsp;signal?: NodeJS.Signals \| null;<br>&nbsp;&nbsp;cleanup_error?: unknown;<br>}</code> |

### `FFmpegNotFound`

Indicates that FFmpeg could not be found or accessed in the system environment.

**Properties**

| Property     | Value                |
| ------------ | -------------------- |
| `name`       | `"FFmpegNotFound"`   |
| `message`    | `string`             |
| `suggestion` | `string`             |
| `code`       | `"FFMPEG_NOT_FOUND"` |

### `FFprobeNotFound`

Indicates that FFprobe could not be found or accessed.

FFprobe is required for inspecting media information and retrieving metadata.

**Properties**

| Property     | Value                 |
| ------------ | --------------------- |
| `name`       | `"FFprobeNotFound"`   |
| `message`    | `string`              |
| `suggestion` | `string`              |
| `code`       | `"FFPROBE_NOT_FOUND"` |

### `SplitFFmpegError`

Indicates that Error occured in splitting processes.

**Properties**

| Property     | Value                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------- |
| `name`       | `"SplitFFmpegError"`                                                                            |
| `message`    | `string`                                                                                        |
| `suggestion` | `string`                                                                                        |
| `code`       | `"SPLIT_FFMPEG_ERROR"`                                                                          |
| `detail`     | <code>{<br />&nbsp;&nbsp;errors: unknown[],<br />&nbsp;&nbsp;total_errors: number<br />}</code> |

### `InvalidMime`

Indicates that an unsupported or invalid media format was provided.

This error can occur when an unsupported video or audio format is used during conversion or extraction.

**Properties**

| Property     | Value                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------- |
| `name`       | `"InvalidMime"`                                                                                   |
| `message`    | `string`                                                                                          |
| `suggestion` | `string`                                                                                          |
| `code`       | `"INVALID_VIDEO_MIME" \| "INVALID_AUDIO_MIME"`                                                    |
| `details`    | <code>{<br />&nbsp;&nbsp;valid_mimes: string[],<br />&nbsp;&nbsp;given_mime: string<br />}</code> |

### `InvalidPath`

Indicates that a provided file path is invalid or cannot be used.

**Properties**

| Property     | Value                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------- |
| `name`       | `"InvalidPath"`                                                                                 |
| `message`    | `string`                                                                                        |
| `suggestion` | `string`                                                                                        |
| `code`       | `"INVALID_PATH"`                                                                                |
| `details`    | <code>{<br />&nbsp;&nbsp;valid_data: unknown,<br />&nbsp;&nbsp;given_type: string<br />}</code> |

### `InvalidSecond`

Indicates that an invalid time value was provided during a trimming or splitting operation.

Examples of invalid values include negative times or time ranges that do not satisfy the operation's requirements.

**Properties**

| Property  | Value                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `name`    | `"InvalidSecond"`                                                                                                                    |
| `message` | `string`                                                                                                                             |
| `code`    | `"INVALID_SECOND"`                                                                                                                   |
| `details` | <code>{<br />&nbsp;&nbsp;start: unknown,<br />&nbsp;&nbsp;end: unknown,<br />&nbsp;&nbsp;duration: number \| undefined<br />}</code> |

### AbortError

Indicate that the process has been terminated with abortion.

| Property     | Value                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| `name`       | `"AbortError"`                                                                                           |
| `message`    | `string`                                                                                                 |
| `suggestion` | `string`                                                                                                 |
| `code`       | `"ABORT_ERROR"`                                                                                          |
| `details`    | <code>{<br />&nbsp;&nbsp;output_path: string,<br />&nbsp;&nbsp;reason: number \| undefined<br />}</code> |

### FFmpegTimeoutError

Indicate that the process has been terminated with timeout.

| Property  | Value                   |
| --------- | ----------------------- |
| `name`    | `"FFmpegTimeoutError"`  |
| `message` | `string`                |
| `code`    | `"FFMPEG_TIMEOUT"`      |
| `details` | `{output_path: string}` |

## Error Codes

nodemediajs uses error codes to identify different error conditions.

| Error Code               | Description                                               |
| ------------------------ | --------------------------------------------------------- |
| `NOT_VIDEO`              | The input is not recognized as a valid video.             |
| `NOT_FILE`               | The provided path does not point to a valid file.         |
| `FFMPEG_ERROR`           | An FFmpeg processing error occurred.                      |
| `FFMPEG_NOT_FOUND`       | FFmpeg is unavailable.                                    |
| `FFPROBE_NOT_FOUND`      | FFprobe is unavailable.                                   |
| `SPLIT_FFMPEG_ERROR`     | FFmpeg failed while splitting the media.                  |
| `DIRECTORY_NOT_FOUND`    | The specified directory does not exist.                   |
| `PATH_EXIST`             | The specified path already exists.                        |
| `PATH_NOT_DIRECTORY`     | The specified path is not a directory.                    |
| `PATH_PERMISSION_DENIED` | Permission to access the specified path was denied.       |
| `DISK_FULL`              | There is not enough disk space to complete the operation. |
| `INVALID_VIDEO_MIME`     | An unsupported video format was provided.                 |
| `INVALID_AUDIO_MIME`     | An unsupported audio format was provided.                 |
| `INVALID_PATH`           | The provided path is invalid.                             |
| `INVALID_SECOND`         | An invalid time value was provided.                       |
| `ABORT_ERROR`            | The operation was aborted.                                |
| `FFMPEG_TIMEOUT`         | The FFmpeg process exceeded its time limit.               |

## Handling Errors

You can use JavaScript `try...catch` blocks to handle errors returned by nodemediajs operations.

### Basic Error Handling

```ts
import { Video } from "nodemediajs";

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
import { Video } from "nodemediajs";

import {
  FFmpegNotFound,
  FFprobeNotFound,
  NotFile,
  NotVideo,
  InvalidMime,
  InvalidPath,
  DirectoryNotFound,
} from "nodemediajs/errors";

const convert = async () => {
  try {
    const video = new Video("./input.mp4");
    const output = await video.toMime("webm", "./output");

    console.log(output);
  } catch (error) {
    if (error instanceof FFmpegNotFound) {
      console.error("FFmpeg is not installed.");
    } else if (error instanceof FFprobeNotFound) {
      console.error("FFprobe is not installed.");
    } else if (error instanceof NotFile) {
      console.error("The provided path is not a file.");
    } else if (error instanceof NotVideo) {
      console.error("The input is not a valid video.");
    } else if (error instanceof InvalidMime) {
      console.error("Unsupported media format.");
    } else if (error instanceof InvalidPath) {
      console.error("Invalid input path.");
    } else if (error instanceof DirectoryNotFound) {
      console.error("Output directory does not exist.");
    } else {
      console.error("An unexpected error occurred:", error);
    }
  }
};

convert();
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
