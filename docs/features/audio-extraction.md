# Audio Extraction

`nodemediajs` allows you to extract audio from video files using FFmpeg.

You can extract the audio stream from a video and save it in different audio formats using the `toAudio()` method.

## Getting Started

Import the `Video` class and create an instance with your input video path.

```ts
import Video from "nodemediajs";

const video = new Video("./input.mp4");
```

## Basic Audio Extraction

Use `toAudio()` to extract audio from your video.

```ts
const output = await video.toAudio("mp3", "./output");

console.log("Extracted audio:", output);
```

The method extracts the audio stream and saves it in the specified destination directory.

### Supported Audio Formats

`nodemediajs` supports the following audio formats:

| Format | Extension |
|---|---|
| MP3 | `.mp3` |
| M4A | `.m4a` |
| WAV | `.wav` |
| FLAC | `.flac` |
| OGG | `.ogg` |
| AIFF | `.aiff` |

## Custom Output Filename

By default, `nodemediajs` generates an output filename automatically.

You can provide a custom filename using the `name` option.

```ts
const output = await video.toAudio("mp3", "./output", {
  name: "extracted-audio"
});

console.log(output);
```

The extracted audio will be saved using the specified filename.

## Track Extraction Progress

You can monitor the extraction process using the `onProgress` callback.

```ts
const output = await video.toAudio("mp3", "./output", {
  onProgress: (progress) => {
    const percentage = Math.round(progress.progress * 100);

    console.log(`Extraction: ${percentage}%`);
    console.log("Time:", progress.time);
    console.log("Speed:", progress.speed);
    console.log("Status:", progress.status);
  }
});
```

The callback provides information about the FFmpeg processing process.

Some available properties include:

| Property | Description |
|---|---|
| `time` | Current processing time |
| `duration` | Total media duration |
| `progress` | Processing progress from `0` to `1` |
| `size` | Current output size |
| `frame` | Current processed frame |
| `fps` | Processing frame rate |
| `bitrate` | Current bitrate |
| `speed` | Processing speed |
| `status` | Processing status: `continue` or `end` |

## Complete Example

The following example extracts audio, sets a custom filename, and tracks the extraction progress.

```ts
import Video from "nodemediajs";

async function extractAudio() {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio("mp3", "./output", {
      name: "my-audio",
      onProgress: (progress) => {
        const percentage = Math.round(progress.progress * 100);

        console.log(`Extraction: ${percentage}%`);
      }
    });

    console.log("Audio extraction completed:", output);
  } catch (error) {
    console.error("Audio extraction failed:", error);
  }
}

extractAudio();
```

## Method Reference

### `toAudio()`

Extracts the audio stream from the input video and saves it in the specified audio format.

**Syntax:**

```ts
video.toAudio(type, destination, options?)
```

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| `type` | `AudioMimeTypes` | Desired output audio format |
| `destination` | `string` | Existing directory where the audio will be saved |
| `options` | `VideoOption` | Optional extraction settings |

**Options:**

| Option | Type | Description |
|---|---|---|
| `name` | `string` | Custom output filename |
| `onProgress` | `function` | Callback for tracking extraction progress |

**Returns:**

`Promise<string>` – Resolves to the generated output audio file path.

## Important Notes

- FFmpeg and FFprobe must be installed and available in your system's PATH.
- The destination directory must already exist.
- The input video must contain an audio stream.
- The output format must be supported by `nodemediajs`.
- Audio extraction does not include the original video stream in the output.

For more details about audio formats and processing options, see the [API Reference](/api/).