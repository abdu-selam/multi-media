# Video Trimming

Video trimming allows you to extract a specific section of a video without processing the entire file.

With **nodemediajs**, you can trim videos to create shorter clips for your applications.

## Basic Example

The following example demonstrates how to trim a video:

```ts
import { Video } from "nodemediajs";

const trimVideo = async () => {
  try {
    const video = new Video("./input.mp4");

    const output = await video.trim(10, 30, "./output");

    console.log("Video trimmed successfully:", output);
  } catch (error) {
    console.error("Video trimming failed:", error);
  }
};

trimVideo();
```

## Understanding the Time Range

The trimming operation uses a start and end time to determine which part of the video should be extracted.

For example:

```ts
const output = await video.trim(10, 30, "./output");
```

This example extracts the section between 10 and 30 seconds.

## Practical Use Cases

Video trimming is useful when you need to:

- Extract highlights from longer videos.
- Remove unnecessary sections.
- Create short video clips.
- Prepare specific video segments for further processing.

## Handling Errors

Always handle possible errors during video processing:

```ts
try {
  const output = await video.trim(10, 30, "./output");
  console.log(output);
} catch (error) {
  console.error("Trimming failed:", error);
}
```

## Related Documentation

- [Video Conversion](./video-conversion.md)
- [Video Trimming](../features/trimming.md)
- [Error Handling](./error-handling.md)
