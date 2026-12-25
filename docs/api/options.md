# Processing Options

nodemediajs provides optional configuration objects that allow you to customize video-processing operations. You can use these options to control output filenames, monitor processing progress, and configure how video segments are processed.

Options are optional. If you do not provide them, the package uses its default processing behavior.

## Available Options

nodemediajs provides three processing option types:

| Type                       | Used With                            | Description                                                           |
| -------------------------- | ------------------------------------ | --------------------------------------------------------------------- |
| `VideoOption`              | `toMime()`, `toAudio()`              | Configures conversion and audio extraction for `Video` methods.       |
| `VideoExtendedOption`      | `videoToMime()`, `videoToAudio()`    | Configures conversion and audio extraction for stand alone functions. |
| `VideoTrimOption`          | `trim()`, `trimStart()`, `trimEnd()` | Configures video trimming for `Video` methods.                        |
| `VideoTrimExtendedOption`  | `trimVideo()`                        | Configures video trimming stand alone functions.                      |
| `VideoSplitOption`         | `split()`, `splitVideo()`            | Configures video splitting for `Video` methods.                       |
| `VideoSplitExtendedOption` | `split()`, `splitVideo()`            | Configures video splitting stand alone functions.                     |

## VideoOption

`VideoOption` provides options for video conversion and audio extraction.

### Type Definition

```ts
type VideoOption = {
  onProgress?: onProgress;
  name?: string;
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
};
```

### Properties

| Property     | Type          | Default        | Description                               |
| ------------ | ------------- | -------------- | ----------------------------------------- |
| `name`       | `string`      | Auto generated | Custom output filename                    |
| `overwrite`  | `boolean`     | `true`         | Whether to overwrite existing files       |
| `mkdir`      | `boolean`     | `false`        | Create directories recursively if needed  |
| `timeout`    | `number`      | None           | Timeout for the extraction process (ms)   |
| `signal`     | `AbortSignal` | None           | Signal to abort the extraction process    |
| `onProgress` | `function`    | None           | Callback for tracking extraction progress |

The same options can be used with `toAudio()`.

## VideoExtendedOption

Extends all properties of `VideoOption` and add `excutePath` option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## VideoTrimOption

`VideoTrimOption` provides additional configuration for trimming video files.

### Type Definition

```ts
type VideoTrimOption = {
  onProgress?: onProgress;
  copy?: boolean;
  name?: string;
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
};
```

### Properties

| Property     | Type          | Default        | Description                                  |
| ------------ | ------------- | -------------- | -------------------------------------------- |
| `name`       | `string`      | Auto-generated | Custom output filename                       |
| `copy`       | `boolean`     | `false`        | Enables stream copy mode                     |
| `overwrite`  | `boolean`     | `true`         | Controls whether existing files are replaced |
| `mkdir`      | `boolean`     | `false`        | Creates the output directory recursively     |
| `timeout`    | `number`      | None           | Process timeout in milliseconds              |
| `signal`     | `AbortSignal` | None           | Signal used to abort the process             |
| `onProgress` | `function`    | None           | Callback for tracking progress               |

You can also use `VideoTrimOption` with `trimStart()`, `trimEnd()`.

## VideoTrimExtendedOption

Extends all properties of `VideoTrimOption` and add excutePath option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## VideoSplitOption

`VideoSplitOption` provides configuration for splitting a video into two separate files.

### Type Definition

```ts
type VideoSplitOption = {
  copy?: boolean;
  onProgressV1?: onProgress;
  onProgressV2?: onProgress;
  nameV1?: string;
  nameV2?: string;
  overwrite?: boolean;
  mkdir?: boolean;
  timeout?: number;
  signal?: AbortSignal;
};
```

### Properties

| Property       | Type          | Default        | Description                                  |
| -------------- | ------------- | -------------- | -------------------------------------------- |
| `nameV1`       | `string`      | Auto-generated | Custom filename for the first part           |
| `nameV2`       | `string`      | Auto-generated | Custom filename for the second part          |
| `copy`         | `boolean`     | `false`        | Enables stream copy mode                     |
| `overwrite`    | `boolean`     | `true`         | Controls whether existing files are replaced |
| `mkdir`        | `boolean`     | `false`        | Creates the output directory recursively     |
| `timeout`      | `number`      | None           | Timeout in milliseconds for each process     |
| `signal`       | `AbortSignal` | None           | Signal used to abort splitting               |
| `onProgressV1` | `function`    | None           | Progress callback for the first part         |
| `onProgressV2` | `function`    | None           | Progress callback for the second part        |

Each progress callback monitors its corresponding output operation.

## VideoSplitExtendedOption

Extends all properties of `VideoSplitOption` and add excutePath option for custom ffmpeg and ffprobe path.

### excutePath

`excutePath` is an object for custom ffprobe and ffmpeg path.

| Property  | Type     | Default   | Description             |
| --------- | -------- | --------- | ----------------------- |
| `ffmpeg`  | `string` | "ffmpeg"  | `ffmpeg` excution path  |
| `ffprobe` | `string` | "ffprobe" | `ffprobe` excution path |

## Progress Callback

The processing option types use the `onProgress` callback to report progress information during processing.

### Type Definition

```ts
type onProgress = (progressData: FFmpegProgressData) => void;
```

> FFmpegProgressData has the following properties

| Property   | Type                  | Description                                                                 |
| ---------- | --------------------- | --------------------------------------------------------------------------- |
| `frame`    | `number \| undefined` | Number of frames processed so far.                                          |
| `fps`      | `number \| undefined` | Current processing speed in frames per second.                              |
| `bitrate`  | `string \| undefined` | Current output bitrate.                                                     |
| `size`     | `number \| undefined` | Current size of the output file.                                            |
| `time`     | `number`              | Timestamp of the media processed so far.                                    |
| `speed`    | `string \| undefined` | Processing speed relative to real time (e.g. `"1.5x"`).                     |
| `status`   | `"continue" \| "end"` | Whether FFmpeg is still running or has finished.                            |
| `duration` | `number`              | Total duration of the input media.                                          |
| `progress` | `number`              | Completion progress as a fraction between 0 and 1, where 1 represents 100%. |

The callback receives an object containing progress information reported by the processing operation.

## Related Documentation

- [Video Class](/api/video)
- [Standalone Functions](/api/standalone-functions)
- [Metadata](/api/metadata)
- [TypeScript Types](/api/types)
