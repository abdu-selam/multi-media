# Error Handling

Media processing operations can fail for different reasons, such as invalid input files, unsupported formats, missing dependencies, or FFmpeg execution errors.

**nodemediajs** provides error handling capabilities that help you identify and manage problems during media processing.

## Using Try...Catch

Since media-processing operations are asynchronous, use `try...catch` to handle errors.

```ts
import Video from "nodemediajs";

const processVideo = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio("mp3", "./output");

    console.log("Processing completed:", output);
  } catch (error) {
    console.error("Processing failed:", error);
  }
};

processVideo();
```

## Handling Specific Errors

If your package provides custom error classes, you can import them to handle specific errors separately.

For example:

```ts
import Video from "nodemediajs";
import { NotVideo } from "nodemediajs/errors";

const processVideo = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.toAudio("mp3", "./output");

    console.log(output);
  } catch (error) {
    if (error instanceof NotVideo) {
      console.error("The provided file is not a valid video.");
      return;
    }

    console.error("An unexpected error occurred:", error);
  }
};

processVideo();
```

## Common Causes of Errors

Some common reasons why media-processing operations may fail include:

| Cause              | Description                                            |
| ------------------ | ------------------------------------------------------ |
| Invalid input      | The input file does not exist or cannot be accessed.   |
| Unsupported format | The requested output format is not supported.          |
| Missing FFmpeg     | FFmpeg is not installed or cannot be found.            |
| Invalid options    | Processing options are incorrectly configured.         |
| Processing failure | FFmpeg encounters an error while processing the media. |

## Best Practices

- Always use `try...catch` with asynchronous processing operations.
- Validate input files before processing them.
- Check that FFmpeg is properly installed and accessible.
- Handle specific errors when custom error classes are available.
- Provide meaningful error messages to help users understand failures.

## Related Documentation

- [Installation](../guide/installation.md)
- [Requirements](../guide/requirements.md)
- [Error Handling](/apis/error.md)
- [Video Conversion](./video-conversion.md)
