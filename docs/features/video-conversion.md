# Video Conversion

`nodemediajs` allows you to convert video files from one format to another using FFmpeg.

You can convert videos into different formats by creating a `Video` instance and calling the `toMime()` method.

## Getting Started

Import the `Video` class and provide the path to your input video.

```ts
import { Video } from "nodemediajs";

const video = new Video("./input.mp4");
```

## Basic Conversion

Use `toMime()` to convert a video into your desired format.

```ts
const output = await video.toMime("mkv", "./output");

console.log("Converted file:", output);
```

The method accepts the output format and destination directory.

### Supported Formats

`nodemediajs` supports the following video formats:

|   Format    | Extension |
| :---------: | --------: |
|     MP4     |    `.mp4` |
|  Matroska   |    `.mkv` |
|    WebM     |   `.webm` |
|     AVI     |    `.avi` |
|  QuickTime  |    `.mov` |
|    MPEG     |   `.mpeg` |
|  Ogg Video  |    `.ogv` |
| Flash Video |    `.flv` |
|     M4V     |    `.m4v` |
|    3GPP     |    `.3gp` |

## Custom Output Filename

By default, `nodemediajs` generates an output filename automatically.

You can specify your own filename using the `name` option.

```ts
const output = await video.toMime("mp4", "./output", {
  name: "converted-video",
});

console.log(output);
```

The generated file will be saved in the specified destination directory.

## Track Conversion Progress

You can monitor conversion progress using the `onProgress` callback.

```ts
const output = await video.toMime("mp4", "./output", {
  onProgress: (progress) => {
    console.log("Progress:", progress.progress * 100, "%");
    console.log("Time:", progress.time);
    console.log("Speed:", progress.speed);
    console.log("Status:", progress.status);
  },
});
```

The callback provides information about the FFmpeg processing process.

Some available properties include:

| Property   | Description                            |
| ---------- | -------------------------------------- |
| `time`     | Current processing time                |
| `duration` | Total media duration                   |
| `progress` | Processing progress from `0` to `1`    |
| `size`     | Current output size                    |
| `frame`    | Current processed frame                |
| `fps`      | Processing frame rate                  |
| `bitrate`  | Current bitrate                        |
| `speed`    | Processing speed                       |
| `status`   | Processing status: `continue` or `end` |

## Overide Existing File

If there is a file with the same name with the result of this method,by default, it will overwrite it with the new file. But you can change this property with `overwrite` option.

```ts
const output = await video.toMime("mp4", "./output", {
  name: "converted-video",
  overwrite: false, // defaults to true
});
```

If the file doesn't exist the new changed video can be created, but if there is a file with the same name it will throw _`PathExist`_ error. _[See Errors page for detail](/api/errors)_

## Make Directory Option

Video to mime method won't work if the destination directory is not exist. But you can force directory creation with mkdir option.

```ts
const output = await video.toMime("mp4", "./output", {
  name: "converted-video",
  mkdir: true, // defaults to false
});
```

If the given destination directory is not exist it will be created recursively.

## Timeout Option

You can also add miliseconds in the timeout option to stop the process if it doesn't finished in specified time.

```ts
const output = await video.toMime("mp4", "./output", {
  name: "converted-video",
  timeout: 5000, // 5 seconds
});
```

If the process doesn't finished in 5 minutes it will be terminated and will raize _`FFmpegTimeoutError`_. _[See Errors page for detail](/api/errors)_

## Process Abortion

You can also add AbortSignal controller to abort the process when you needed.

```ts
const controller = new AbortController();
setTimeout(() => {
  controller.abort();
}, 700);

const output = await video.toMime("mp4", "./output", {
  name: "converted-video",
  signal: controller.signal,
});
```

It will abort the process and the process exit with _`AbortError`_. _[See Errors page for detail](/api/errors)_

## Complete Example

The following example converts a video, sets a custom filename, and tracks its progress.

```ts
import { Video } from "nodemediajs";

async function convertVideo() {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toMime("webm", "./output", {
      name: "my-video",
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Conversion: ${percentage}%`);
      },
      mkdir: true,
      timeout: 60000,
    });

    console.log("Conversion completed:", output);
  } catch (error) {
    console.error("Conversion failed:", error);
  }
}

convertVideo();
```

## Method Reference

### `toMime()`

Converts the input video into the specified output format.

**Syntax:**

```ts
video.toMime(type, destination, options?)
```

### Parameters

| Parameter     | Type             | Description                                       |
| ------------- | ---------------- | ------------------------------------------------- |
| `type`        | `VideoMimeTypes` | Desired output video format                       |
| `destination` | `string`         | Existing directory where the output will be saved |
| `options`     | `VideoOption`    | Optional conversion settings                      |

### Options

| Option       | Type          | Description                                        |
| ------------ | ------------- | -------------------------------------------------- |
| `name`       | `string`      | Custom output filename                             |
| `mkdir`      | `boolean`     | Option to create folders recursively               |
| `overwrite`  | `boolean`     | To overwrite if file exist in destinayion          |
| `timeout`    | `number`      | Timeout in milliseconds for the conversion process |
| `signal`     | `AbortSignal` | Signal to abort the conversion process             |
| `onProgress` | `function`    | Callback for tracking conversion progress          |

**Returns:**

`Promise<string>` – Resolves to the generated output file path.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's PATH.
- The destination directory must already exist.
- The input file must be a valid video file.
- The output format must be supported by `nodemediajs`.

For more details about conversion options and types, see the [API Reference](/api/).
